import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/content";

const publicSans = Public_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={publicSans.className}>
      <body>{children}</body>
    </html>
  );
}