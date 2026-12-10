import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Rishi Patel | Software Engineer",
    template: "%s | Rishi Patel",
  },
  description:
    "Rishi Patel is a software engineer and M.S. Computer Science candidate (May 2027) with projects in web development, software security, and Python research tools.",
  openGraph: {
    title: "Rishi Patel | Software Engineer",
    description: "Explore applications, Python tools, and research projects by Rishi Patel, including code, testing, and results.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0d12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}
