"use client";

import Image from "next/image";

const footerLinks = {
  Investments: [
    "Venture Capital",
    "Private Equity",
    "Crypto & Digital Assets",
    "AI & DeepTech",
    "DeFi & Web3",
    "FinTech",
  ],
  Company: [
    "About Us",
    "Leadership Team",
    "Portfolio",
    "Careers",
    "Press & Media",
    "Contact",
  ],
  Resources: [
    "Market Insights",
    "Research Reports",
    "LP Portal",
    "Pitch Guidelines",
    "FAQ",
    "Blog",
  ],
  Legal: [
    "Terms of Service",
    "Privacy Policy",
    "Cookie Policy",
    "Disclosures",
    "Regulatory",
  ],
};

const socialLinks = [
  {
    name: "LinkedIn",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 mb-4 lg:mb-0">
            <a href="#" className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 relative overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="BullFund Capital"
                  fill
                  className="object-cover object-left"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[0.6rem] font-bold tracking-[0.2em] uppercase text-gold">
                  Bull Fund
                </span>
                <span className="text-[0.5rem] font-medium tracking-[0.15em] uppercase text-silver/60">
                  Venture Capital
                </span>
              </div>
            </a>
            <p className="text-[0.75rem] text-white/30 leading-relaxed mb-5 max-w-[250px]">
              A global investment firm backing the future of technology,
              blockchain, and financial innovation.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/30 hover:text-gold hover:border-gold/30 transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-white/50 mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[0.75rem] text-white/25 hover:text-gold transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.04] mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[0.68rem] text-white/20 text-center md:text-left leading-relaxed max-w-[700px]">
            © {new Date().getFullYear()} BullFund Capital Management LLC. All
            rights reserved. This website does not constitute an offer to sell or
            a solicitation of an offer to buy any securities. Past performance is
            not indicative of future results. Investments involve risk including
            possible loss of principal.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-[0.68rem] text-white/20 hover:text-gold transition-colors"
            >
              SEC Disclosures
            </a>
            <a
              href="#"
              className="text-[0.68rem] text-white/20 hover:text-gold transition-colors"
            >
              Form ADV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
