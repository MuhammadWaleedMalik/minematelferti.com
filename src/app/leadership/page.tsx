"use client";

import Image from "next/image";

const leaders = [
  { name: "Robert Smith", role: "Chief Executive Officer", image: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
  { name: "Sarah Chen", role: "Head of Market Analysis", image: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
  { name: "David Miller", role: "Director of Consulting", image: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
  { name: "Elena Rodriguez", role: "Chief Technology Officer", image: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
  { name: "Michael Wong", role: "Head of Strategy", image: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
  { name: "Anna Peters", role: "Global Commercial Director", image: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
];

export default function LeadershipPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-32 px-6 bg-gradient-to-br from-[#1a0b2e] to-[#260936] text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Our <span className="text-purple-400">Leadership</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Driven by decades of expertise and a commitment to independent market intelligence.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {leaders.map((person, idx) => (
            <div key={idx} className="group space-y-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100">
                <Image 
                  src={person.image} 
                  alt={person.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-gray-900">{person.name}</h3>
                <p className="text-purple-600 font-bold text-sm uppercase tracking-widest">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
