"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";

const pricingTiers = [
  {
    name: "Basic",
    price: "Free",
    description: "Essential market news and basic data access.",
    features: [
      "Daily Market Summaries",
      "Basic Price Indices (Delay: 24h)",
      "Standard Market Reports",
      "Limited Dashboard Access",
    ],
    notIncluded: [
      "Historical Data (5+ Years)",
      "Advanced Predictive Analytics",
      "Direct API Access",
      "Priority Expert Consulting",
    ],
    cta: "Start for Free",
    link: "/register",
    popular: false,
  },
  {
    name: "Professional",
    price: "$499",
    period: "/mo",
    description: "Deep analytics and real-time data for industry leaders.",
    features: [
      "Real-time Price Benchmarking",
      "Full Historical Data Access",
      "Predictive Price Modeling",
      "Custom Dashboard & Alerts",
      "Exclusive Monthly Insights",
      "Mobile App Integration",
    ],
    notIncluded: [
      "Direct API Integration",
      "Priority Expert Consulting",
    ],
    cta: "Start Free Trial",
    link: "/register",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for global organizations.",
    features: [
      "Full API Access & Integration",
      "Priority Expert Consulting",
      "Custom Market Research",
      "Multi-user Global License",
      "Dedicated Account Manager",
      "On-site Training & Workshops",
      "Advanced Risk Assessment",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    link: "/contact",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#1a0b2e] to-[#260936] text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Premium Market <span className="text-purple-400">Intelligence</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Choose the intelligence level that fits your business needs. Transparent pricing for global commodity insights.
          </p>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-24 px-6 -mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, idx) => (
            <div 
              key={idx} 
              className={`relative bg-white rounded-3xl p-10 border shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                tier.popular ? 'border-purple-500 ring-4 ring-purple-500/10' : 'border-gray-100'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{tier.name}</h3>
                  <p className="text-sm text-gray-500 mt-2">{tier.description}</p>
                </div>
                
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-gray-900">{tier.price}</span>
                  {tier.period && <span className="text-xl text-gray-400">{tier.period}</span>}
                </div>

                <div className="space-y-4 pt-6 border-t border-gray-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">What&apos;s Included</p>
                  <ul className="space-y-3">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-700 font-medium">
                        <Check size={18} className="text-green-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {tier.notIncluded.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-400 font-medium">
                        <X size={18} className="text-gray-300 shrink-0 mt-0.5" />
                        <span className="line-through">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link 
                  href={tier.link}
                  className={`block w-full py-4 text-center font-black rounded-xl transition-all ${
                    tier.popular 
                      ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-lg shadow-purple-200' 
                      : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg shadow-gray-200'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ or Trust Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-3xl font-black text-gray-900">Why choose Minematelferti?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
                <Check size={24} />
              </div>
              <h4 className="font-bold text-gray-900">Unbiased Data</h4>
              <p className="text-sm text-gray-500 leading-relaxed">Our independence ensures that our data and analysis remain objective and trustworthy.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
                <Check size={24} />
              </div>
              <h4 className="font-bold text-gray-900">Expert Analysis</h4>
              <p className="text-sm text-gray-500 leading-relaxed">Over 200 experts worldwide providing deep context to every market move.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
                <Check size={24} />
              </div>
              <h4 className="font-bold text-gray-900">Global Reach</h4>
              <p className="text-sm text-gray-500 leading-relaxed">Coverage of every major commodity hub from London to Singapore.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
