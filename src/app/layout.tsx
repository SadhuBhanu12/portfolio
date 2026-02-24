import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sadhu Bhanu Prasad | Full Stack Developer & AI Enthusiast",
  description:
    "Portfolio of Sadhu Bhanu Prasad — B.Tech CSE student at IARE Hyderabad. Full Stack Developer, AI/ML Enthusiast, Cloud Engineer. CGPA 8.97.",
  keywords: [
    "Sadhu Bhanu Prasad",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "Python",
    "AWS",
    "Hyderabad",
  ],
  authors: [{ name: "Sadhu Bhanu Prasad" }],
  openGraph: {
    title: "Sadhu Bhanu Prasad | Full Stack Developer",
    description: "Portfolio showcasing AI, Cloud & Full Stack projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
