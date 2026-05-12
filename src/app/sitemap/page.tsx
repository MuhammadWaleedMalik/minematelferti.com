"use client";

import Link from "next/link";

const sitemapData = [
  {
    title: "Main Sections",
    links: [
      { name: "Home", href: "/" },
      { name: "Market Data", href: "/data" },
      { name: "Market Insights", href: "/insight" },
      { name: "Consulting & Strategy", href: "/strategy" },
      { name: "Communities & Events", href: "/communities" },
      { name: "Industry Solutions", href: "/solutions" },
      { name: "Market Segments", href: "/commodities" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Our History", href: "/history" },
      { name: "Leadership Team", href: "/leadership" },
      { name: "Our Approach", href: "/approach" },
      { name: "Global Locations", href: "/locations" },
      { name: "Careers", href: "/careers" },
      { name: "Press & Media", href: "/press" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Portal & Services",
    links: [
      { name: "MF Online Portal", href: "/online" },
      { name: "Pricing & Subscriptions", href: "/pricing" },
      { name: "Preference Centre", href: "/preferences" },
      { name: "Client Login", href: "/login" },
      { name: "Request Access", href: "/register" },
    ],
  },
  {
    title: "Legal & Privacy",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms and Conditions", href: "/terms" },
      { name: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">Sitemap</h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed">
            A comprehensive overview of all pages and sections on Minematelferti.com.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
          {sitemapData.map((section, idx) => (
            <div key={idx} className="space-y-8">
              <h3 className="text-xl font-black text-gray-900 uppercase tracking-widest pb-4 border-b border-gray-100">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link href={link.href} className="text-sm font-bold text-gray-500 hover:text-purple-600 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
