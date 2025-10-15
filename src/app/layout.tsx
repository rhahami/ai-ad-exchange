import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Ad Exchange - Creators & Brands",
  description: "Automate UGC ad production using AI-generated digital clones of real creators. Bridge the gap between brands and creators with scalable creative content.",
  keywords: ["AI advertising", "UGC", "creator economy", "digital clones", "automated marketing"],
  authors: [{ name: "AI Ad Exchange" }],
  openGraph: {
    title: "AI Ad Exchange - Creators & Brands",
    description: "Automate UGC ad production using AI-generated digital clones of real creators.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} antialiased`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
