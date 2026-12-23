import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMK. — Software & Embedded Engineer",
  description: "Personal portfolio of Asiedu Minta Kwaku",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans text-sm">{children}</body>
    </html>
  );
}
