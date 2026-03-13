import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KZR Parts Documentation",
  description: "Documentation for KZR gearbox components",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
