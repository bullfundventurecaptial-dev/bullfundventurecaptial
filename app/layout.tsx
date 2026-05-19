import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BullFund Capital | Institutional Venture Capital & Digital Asset Investments",
  description:
    "BullFund Capital is a global venture capital firm investing in transformative technologies — AI, blockchain, Web3, DeFi, fintech, and digital assets. Partnering with visionary founders to build the future of finance.",
  keywords: [
    "venture capital",
    "private equity",
    "crypto investments",
    "blockchain",
    "Web3",
    "AI investments",
    "fintech",
    "DeFi",
    "digital assets",
    "institutional capital",
  ],
  openGraph: {
    title: "BullFund Capital | Investing In The Future Of Global Innovation",
    description:
      "A global venture capital firm specializing in AI, blockchain, Web3, fintech, and digital asset investments.",
    type: "website",
    siteName: "BullFund Capital",
  },
  twitter: {
    card: "summary_large_image",
    title: "BullFund Capital",
    description:
      "Institutional-grade investments in AI, blockchain, Web3, and digital assets.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay min-h-full flex flex-col bg-[#050505] text-[#f0f0f0]">
        {children}
      </body>
    </html>
  );
}
