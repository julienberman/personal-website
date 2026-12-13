import type { Metadata } from "next";

import "./globals.css";

import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { ThemeToggle } from "@/components/ui/theme_toggle";

const theme_script = `if (localStorage.getItem("theme") === "light") document.documentElement.classList.add("light");`;

export const metadata: Metadata = {
  title: "Julien Berman",
  description: "Personal website for Julien Berman",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme_script }} />
      </head>
      <body className="antialiased">
        <div className="mx-auto min-h-screen w-full max-w-6xl px-6 sm:px-10">
          <header className="sticky top-0 z-50 flex items-center gap-6 border-b border-border bg-background py-5">
            <Button
              asChild
              className="text-lg font-bold tracking-tight"
              size="nav"
              variant="ghost"
            >
              <Link href="/">Julien Berman</Link>
            </Button>

            <nav className="ml-auto flex items-center gap-2">
              <Button asChild size="nav" variant="ghost">
                <Link href="/">Info</Link>
              </Button>
              <Button asChild size="nav" variant="ghost">
                <Link href="/projects">Projects</Link>
              </Button>
              <Button asChild size="nav" variant="ghost">
                <a href="/resume.pdf" rel="noreferrer" target="_blank">
                  Resume
                </a>
              </Button>
              <ThemeToggle />
            </nav>
          </header>

          <div className="py-8">{children}</div>
        </div>
      </body>
    </html>
  );
}
