import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Welcome to my Portfolio ",
  description:
    "Modern portfolio showcasing full-stack development, and creative engineering. Built with Next.js 16 & React 19.",
  keywords: ["portfolio", "developer", "nextjs", "react", "typescript", "fullstack"],
  authors: [{ name: "Rafli Ahmad Fachrezi" }],
  openGraph: {
    title: "Portfolio — Rafli Ahmad Fachrezi",
    description: "Modern dark neon portfolio built with Next.js 16 & React 19",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise superhuman">
        {children}
      </body>
    </html>
  );
}
