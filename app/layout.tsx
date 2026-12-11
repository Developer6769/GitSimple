import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "GitSimple — Git & GitHub, finally explained.",
  description: "A practical, beginner-friendly handbook for the real problems you run into with Git and GitHub.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint to avoid a dark-to-light flash. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("gitsimple-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
