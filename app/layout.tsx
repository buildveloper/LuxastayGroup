import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Luxastay Group | Building Value Across Multiple Industries",
  description:
    "A dynamic, diversified ecosystem operating across Real Estate, Financial Technology, Digital Assets & Blockchain, Technology Solutions, and Innovation Ventures.",
  keywords: [
    "Luxastay Group",
    "real estate",
    "financial technology",
    "blockchain",
    "digital assets",
    "innovation",
    "investment",
  ],
  openGraph: {
    title: "The Luxastay Group",
    description:
      "Building Value Across Multiple Industries — Real Estate, Fintech, Blockchain, Technology & Innovation.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-burgundy-primary text-cream font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
