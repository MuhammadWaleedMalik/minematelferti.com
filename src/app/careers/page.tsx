import { Briefcase, Heart, Globe, Users } from 'lucide-react';
import Link from 'next/link';

export default function CareersPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto space-y-24">
      <div className="text-center space-y-8">
        <h1 className="text-4xl md:text-7xl font-bold">Build the Future of <span className="gradient-text">Commodities</span></h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Join a global team of experts dedicated to providing clarity and transparency to the world's most critical industries.
        </p>
        <Link href="#jobs" className="inline-flex px-10 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/80 transition-all">
          View Open Positions
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ValueCard icon={<Globe className="text-primary" />} title="Global Impact" description="Work on projects that shape the global energy transition." />
        <ValueCard icon={<Users className="text-secondary" />} title="Expert Team" description="Learn from and collaborate with industry-leading analysts." />
        <ValueCard icon={<Heart className="text-accent" />} title="Inclusive Culture" description="A diverse workplace where every voice matters." />
        <ValueCard icon={<Briefcase className="text-primary" />} title="Growth" description="Continuous learning and professional development." />
      </div>

      <div id="jobs" className="space-y-12">
        <h2 className="text-3xl font-bold">Open Positions</h2>
        <div className="space-y-4">
          <JobItem title="Senior Commodity Analyst - Copper" location="London, UK" department="Analysis" />
          <JobItem title="Market Reporter - Fertilizers" location="Singapore" department="Price Reporting" />
          <JobItem title="Management Consultant" location="New York, USA" department="Consulting" />
          <JobItem title="Full Stack Developer" location="Mumbai, India" department="Technology" />
        </div>
      </div>
    </div>
  );
}

const ValueCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="glass p-8 rounded-2xl border text-center space-y-4">
    <div className="mx-auto w-fit p-4 bg-white/5 rounded-2xl">{icon}</div>
    <h3 className="font-bold">{title}</h3>
    <p className="text-xs text-muted leading-relaxed">{description}</p>
  </div>
);

const JobItem = ({ title, location, department }: { title: string; location: string; department: string }) => (
  <div className="glass p-6 rounded-xl border flex flex-col md:flex-row justify-between items-center gap-4 hover:border-primary/50 transition-all cursor-pointer group">
    <div>
      <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{title}</h4>
      <div className="text-sm text-muted flex gap-4">
        <span>{location}</span>
        <span>•</span>
        <span>{department}</span>
      </div>
    </div>
    <div className="px-6 py-2 border border-white/10 rounded-lg text-sm font-bold group-hover:bg-white group-hover:text-black transition-all">
      Apply Now
    </div>
  </div>
);
