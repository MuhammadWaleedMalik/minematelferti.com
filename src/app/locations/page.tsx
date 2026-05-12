"use client";

import { MapPin, Globe } from "lucide-react";

const offices = [
  { region: "Europe", city: "London", address: "1st Floor, MidCity Place, 71 High Holborn, London, WC1V 6EA", phone: "+44 20 7903 2000" },
  { region: "Americas", city: "New York", address: "245 Park Avenue, 39th Floor, New York, NY 10167", phone: "+1 212 903 1000" },
  { region: "Americas", city: "Santiago", address: "Av. Vitacura 2670, Piso 15, Las Condes, Santiago, Chile", phone: "+56 2 2331 1000" },
  { region: "Asia Pacific", city: "Singapore", address: "10 Collyer Quay, #10-01 Ocean Financial Centre, Singapore 049315", phone: "+65 6773 1000" },
  { region: "Asia Pacific", city: "Beijing", address: "Unit 1008, 10/F, China World Office 1, No. 1 Jianguomenwai Avenue, Beijing 100004", phone: "+86 10 6510 1000" },
  { region: "Asia Pacific", city: "Sydney", address: "Level 25, 100 Mount Street, North Sydney, NSW 2060", phone: "+61 2 8903 1000" },
];

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-32 px-6 bg-[#1a0b2e] text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight">Global <span className="text-purple-400">Presence</span></h1>
            <p className="text-xl text-white/70 max-w-xl leading-relaxed">
              With 15 offices worldwide, we provide local expertise with a global perspective.
            </p>
          </div>
          <div className="flex-1 w-full aspect-video bg-white/5 rounded-[40px] border border-white/10 flex items-center justify-center p-12">
            <Globe className="w-full h-full text-white/20 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offices.map((office, idx) => (
            <div key={idx} className="bg-gray-50 p-10 rounded-[32px] border border-gray-100 hover:border-purple-200 transition-all group">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-purple-600 mb-1">{office.region}</p>
                    <h3 className="text-3xl font-black text-gray-900">{office.city}</h3>
                  </div>
                  <MapPin className="text-gray-300 group-hover:text-purple-500 transition-colors" size={32} />
                </div>
                <div className="space-y-4 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500 leading-relaxed min-h-[3rem]">{office.address}</p>
                  <p className="text-sm font-bold text-gray-900">{office.phone}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
