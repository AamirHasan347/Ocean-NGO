import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

// Loading the Outfit font
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "OceanSave | NGO Frontend Showcase",
  description: "A modern frontend showcase for an Ocean Conservation NGO.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Applying the font variable and a generic sans class */}
      <body className={`${outfit.variable} font-sans`}>{children}</body>
    </html>
  );
}
