"use client";

import { Shield, Zap, Search, Target } from "lucide-react";

export default function ApproachPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-32 px-6 bg-gradient-to-br from-[#1a0b2e] to-[#260936] text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Our <span className="text-purple-400">Approach</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Methodology rooted in independence, transparency, and deep industry expertise.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">Independence is our greatest asset.</h2>
              <p className="text-gray-500 leading-relaxed">
                As an independently owned organization, we are free from the conflicts of interest that can affect brokers or bank analysts. Our only priority is provide you with the most accurate and objective market intelligence possible.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
                  <Shield size={24} />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Integrity</h4>
                <p className="text-sm text-gray-500 leading-relaxed">We maintain the highest standards of data integrity and ethical analysis.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
                  <Target size={24} />
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Precision</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Rigorous data collection and verification processes ensure total accuracy.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-[40px] p-12 space-y-8">
            <h3 className="text-2xl font-black text-gray-900">The MF Methodology</h3>
            <div className="space-y-6">
              <MethodStep number="01" title="Primary Data Collection" description="Direct contact with hundreds of market participants daily." />
              <MethodStep number="02" title="Multi-Source Verification" description="Triangulating data from buyers, sellers, and logistics providers." />
              <MethodStep number="03" title="Expert Interpretation" description="Adding context and forward-looking analysis from our specialists." />
              <MethodStep number="04" title="Rigorous Quality Control" description="Final review by our internal price assessment committee." />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const MethodStep = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <div className="flex gap-6">
    <span className="text-2xl font-black text-purple-200">{number}</span>
    <div className="space-y-1">
      <h4 className="font-bold text-gray-900">{title}</h4>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  </div>
);
