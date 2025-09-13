import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Assistant - Document Analysis",
  description: "Personal AI chat assistant for document analysis. Upload your documents and get instant manager-style analysis with actionable insights in JSON format.",
  keywords: ["AI", "document analysis", "business intelligence", "automation", "insights"],
  authors: [{ name: "AI Assistant" }],
  robots: "index, follow",
  openGraph: {
    title: "AI Assistant - Document Analysis",
    description: "Upload documents and get instant AI-powered analysis with actionable business insights",
    type: "website",
    locale: "en_US",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
