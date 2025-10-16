import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AeroBuds Studio",
  description:
    "Figma-inspired 3D workspace for exploring the next generation of adaptive AI earbuds.",
  openGraph: {
    title: "AeroBuds Studio",
    description:
      "A dimensional design surface showcasing adaptive AI earbuds in an immersive Figma-like canvas.",
    url: "https://agentic-68980c3e.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "AeroBuds Studio",
    description:
      "Figma-inspired 3D workspace for next-gen adaptive AI earbuds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
