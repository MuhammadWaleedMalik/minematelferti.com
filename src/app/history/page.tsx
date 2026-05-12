"use client";

import Image from "next/image";

const timelineEvents = [
  { year: "1985", title: "Founding", description: "MF was founded in London to provide specialized analysis for the fertilizer industry." },
  { year: "1995", title: "Metals Expansion", description: "Expanded operations to include base metals and steel market coverage." },
  { year: "2005", title: "Global Presence", description: "Opened offices in Beijing, Singapore, and New York to serve global clients." },
  { year: "2015", title: "Digital Evolution", description: "Launched MF Online, our flagship real-time market data platform." },
  { year: "2023", title: "Sustainability Focus", description: "Introduced industry-leading carbon cost modeling and ESG analytics." },
];

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-32 px-6 bg-[#1a0b2e] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <Image src="https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" alt="Background" width={1000} height={1000} className="object-cover h-full" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">Our <span className="text-purple-400">History</span></h1>
          <p className="text-xl text-white/70 max-w-2xl leading-relaxed">
            Four decades of independence, expertise, and innovation in global commodity markets.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="space-y-20 relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-100 -translate-x-1/2 hidden md:block"></div>
          
          {timelineEvents.map((event, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row items-center gap-10 ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
              <div className="flex-1 text-center md:text-right w-full">
                {idx % 2 === 0 && (
                  <div className="space-y-4">
                    <span className="text-6xl font-black text-gray-100">{event.year}</span>
                    <h3 className="text-2xl font-bold text-gray-900">{event.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{event.description}</p>
                  </div>
                )}
              </div>
              
              <div className="relative z-10 w-4 h-4 bg-purple-500 rounded-full border-4 border-white shadow-xl"></div>
              
              <div className="flex-1 text-center md:text-left w-full">
                {idx % 2 !== 0 && (
                  <div className="space-y-4">
                    <span className="text-6xl font-black text-gray-100">{event.year}</span>
                    <h3 className="text-2xl font-bold text-gray-900">{event.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{event.description}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
