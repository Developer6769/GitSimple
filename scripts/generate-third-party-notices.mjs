import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nodeModules = path.join(root, "node_modules");
const packages = [];
const visited = new Set();
const licenseFilePattern = /^(license|licence|copying|notice)(?:[._-].*)?$/i;
const fallbackLicenseFiles = new Map([
  ["@next/env", "node_modules/next/license.md"],
  ["@next/swc-win32-x64-msvc", "node_modules/next/license.md"],
  ["client-only", "node_modules/react/LICENSE"],
  ["dlv", "licenses/dlv-MIT.txt"],
]);

function declaredLicense(metadata) {
  if (typeof metadata.license === "string") return metadata.license;
  if (metadata.license?.type) return metadata.license.type;
  if (Array.isArray(metadata.licenses)) return metadata.licenses.map((item) => item.type || "unspecified").join(" OR ");
  return "not specified in package metadata";
}

async function findLicenseFiles(packageDirectory, entries) {
  const files = entries
    .filter((entry) => licenseFilePattern.test(entry.name) && (entry.isFile() || entry.isSymbolicLink()))
    .map((entry) => path.join(packageDirectory, entry.name));

  async function collectDirectoryFiles(directory) {
    const directoryEntries = await readdir(directory, { withFileTypes: true });
    const collected = [];
    for (const entry of directoryEntries) {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) collected.push(...await collectDirectoryFiles(entryPath));
      else if (entry.isFile() || entry.isSymbolicLink()) collected.push(entryPath);
    }
    return collected;
  }

  for (const entry of entries.filter((item) => item.isDirectory() && /^licenses?$/i.test(item.name))) {
    files.push(...await collectDirectoryFiles(path.join(packageDirectory, entry.name)));
  }

  return files.sort();
}

async function scanModulesDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === ".bin" || entry.name.startsWith(".")) continue;
    const entryPath = path.join(directory, entry.name);
    if (entry.name.startsWith("@") && entry.isDirectory()) {
      const scopedEntries = await readdir(entryPath, { withFileTypes: true });
      for (const scopedEntry of scopedEntries) {
        if (scopedEntry.isDirectory() || scopedEntry.isSymbolicLink()) {
          await scanPackageDirectory(path.join(entryPath, scopedEntry.name));
        }
      }
    } else if (entry.isDirectory() || entry.isSymbolicLink()) {
      await scanPackageDirectory(entryPath);
    }
  }
}

async function scanPackageDirectory(directory) {
  const resolvedDirectory = path.resolve(directory);
  if (visited.has(resolvedDirectory)) return;
  visited.add(resolvedDirectory);

  const entries = await readdir(directory, { withFileTypes: true });
  const packageFile = entries.find((entry) => entry.isFile() && entry.name === "package.json");
  if (packageFile) {
    const metadata = JSON.parse(await readFile(path.join(directory, "package.json"), "utf8"));
    let licenseFiles = await findLicenseFiles(directory, entries);
    if (licenseFiles.length === 0 && fallbackLicenseFiles.has(metadata.name)) {
      licenseFiles = [path.join(root, fallbackLicenseFiles.get(metadata.name))];
    }

    packages.push({
      name: metadata.name || path.basename(directory),
      version: metadata.version || "unknown version",
      license: declaredLicense(metadata),
      directory,
      licenseFiles,
    });
  }

  const nestedModules = entries.find((entry) => entry.isDirectory() && entry.name === "node_modules");
  if (nestedModules) await scanModulesDirectory(path.join(directory, "node_modules"));
}

await scanModulesDirectory(nodeModules);
packages.sort((left, right) => left.name.localeCompare(right.name) || left.version.localeCompare(right.version) || left.directory.localeCompare(right.directory));

const sections = [
  "THIRD-PARTY SOFTWARE NOTICES",
  "Generated from the installed npm dependency tree by `npm run licenses`.",
  "Includes production and development dependencies. Keep this file and the original package notices when redistributing applicable dependency copies.",
  "",
];

for (const item of packages) {
  sections.push("=".repeat(78));
  sections.push(`Package: ${item.name}@${item.version}`);
  sections.push(`Declared license: ${item.license}`);

  if (item.licenseFiles.length === 0) {
    sections.push("No license text file was found in this installed package. Verify the declared license with the upstream project before redistribution.");
  }

  for (const licensePath of item.licenseFiles) {
    const relativePath = path.relative(root, licensePath).split(path.sep).join("/");
    const text = await readFile(licensePath, "utf8");
    sections.push(`Source file: ${relativePath}`);
    sections.push("-".repeat(78));
    sections.push(text.replace(/\s+$/, ""));
    sections.push("");
  }
  sections.push("");
}

const output = path.join(root, "THIRD_PARTY_NOTICES.txt");
await writeFile(output, `${sections.join("\n")}\n`, "utf8");

const missing = packages.filter((item) => item.licenseFiles.length === 0);
console.log(`Wrote notices for ${packages.length} installed packages to THIRD_PARTY_NOTICES.txt.`);
console.log(`${missing.length} packages did not contain a recognized license text file.`);
for (const item of missing) console.log(`  ${item.name}@${item.version}: ${item.license}`);
