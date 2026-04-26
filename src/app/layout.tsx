import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shree Cleaning Accounting",
  description: "Enterprise accounting dashboard foundation for Shree Cleaning"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
