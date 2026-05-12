"use client";

import Link from "next/link";
import { Monitor, Shield, Database, Users, ArrowRight } from "lucide-react";

export default function OnlinePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-32 px-6 bg-[#1a0b2e] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-black uppercase tracking-widest">
              The Digital Hub
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
              MF <span className="text-purple-400">Online</span> Portal
            </h1>
            <p className="text-xl text-white/70 max-w-xl leading-relaxed">
              Access all your market analysis, real-time prices, and historical data in one integrated digital experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/login" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-xl transition-all shadow-xl shadow-purple-500/20 flex items-center gap-2">
                Sign In to Portal <ArrowRight size={20} />
              </Link>
              <Link href="/register" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-black rounded-xl border border-white/10 transition-all">
                Request Demo
              </Link>
            </div>
          </div>
          <div className="relative aspect-video bg-white/5 rounded-[40px] border border-white/10 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 group-hover:opacity-0 transition-opacity"></div>
            <div className="p-12 flex items-center justify-center h-full">
              <Monitor className="w-32 h-32 text-white/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureItem 
            icon={<Database size={32} />} 
            title="Real-time Data" 
            description="Continuous price updates from every major commodity exchange and trade hub." 
          />
          <FeatureItem 
            icon={<Shield size={32} />} 
            title="Secure Access" 
            description="Enterprise-grade security with multi-factor authentication and data encryption." 
          />
          <FeatureItem 
            icon={<Users size={32} />} 
            title="Collaboration" 
            description="Share insights and charts directly with your team and external stakeholders." 
          />
        </div>
      </section>
    </div>
  );
}

const FeatureItem = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="space-y-6 p-10 bg-gray-50 rounded-[32px] border border-gray-100 hover:border-purple-200 transition-all group">
    <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div className="space-y-2">
      <h3 className="text-2xl font-black text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  </div>
);
