import { Award, Globe2, Users2, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto space-y-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold">About <span className="gradient-text">Minematelferti</span></h1>
          <p className="text-xl text-muted leading-relaxed">
            Founded with a vision to provide transparency to complex commodity markets, Minematelferti has grown into the world's leading independent source of market intelligence for the mining and fertilizer sectors.
          </p>
          <p className="text-muted leading-relaxed">
            We are committed to independence, accuracy, and depth. Our global team of over 300 analysts and consultants work from 15 offices worldwide to ensure we provide the most comprehensive view of the global supply chain.
          </p>
        </div>
        <div className="aspect-square glass rounded-3xl border relative overflow-hidden flex items-center justify-center p-12">
          <div className="grid grid-cols-2 gap-8 w-full">
            <AboutStat icon={<Globe2 size={32} className="text-primary" />} value="15" label="Global Offices" />
            <AboutStat icon={<Users2 size={32} className="text-secondary" />} value="300+" label="Expert Analysts" />
            <AboutStat icon={<Award size={32} className="text-accent" />} value="30y" label="Industry Experience" />
            <AboutStat icon={<ShieldCheck size={32} className="text-primary" />} value="100%" label="Independent" />
          </div>
        </div>
      </div>

      <div className="space-y-12 text-center">
        <h2 className="text-3xl font-bold">Our Global Presence</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-sm font-medium text-muted">
          {['London', 'Beijing', 'New York', 'Sydney', 'Singapore', 'Mumbai', 'Sao Paulo', 'Santiago', 'Tokyo', 'Johannesburg'].map(city => (
            <div key={city} className="py-4 border-b border-white/5 hover:text-white transition-colors cursor-default">{city}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

const AboutStat = ({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) => (
  <div className="space-y-4">
    <div className="p-3 bg-white/5 rounded-xl w-fit">{icon}</div>
    <div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-xs text-muted uppercase tracking-wider">{label}</div>
    </div>
  </div>
);
