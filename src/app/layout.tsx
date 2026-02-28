import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "PWBrown - 2",
  description: "PWBrown - 2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
