import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sebastian Błażejewski | React Native Developer",
  description:
    "React Native developer from Wrocław, Poland. I build and ship my own iOS apps: Training Tools and Who Pays?!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
