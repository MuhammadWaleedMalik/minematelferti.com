import { Newspaper, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PressPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto space-y-16">
      <div className="space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">Press & <span className="gradient-text">Media</span></h1>
        <p className="text-xl text-muted max-w-3xl">
          Latest news, press releases, and media resources from Minematelferti.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass p-8 rounded-2xl border hover:border-primary/50 transition-all group cursor-pointer">
              <div className="text-xs text-primary font-bold mb-2 uppercase">Press Release</div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">Minematelferti Announces New Green Steel Cost Model</h3>
              <p className="text-muted text-sm mb-6">April {25-i}, 2026 — London, UK. Minematelferti today announced the launch of its innovative cost modeling tool for the green steel industry...</p>
              <div className="flex items-center gap-2 text-sm font-bold">Read More <ArrowRight size={16} /></div>
            </div>
          ))}
        </div>
        
        <div className="space-y-8">
          <div className="glass p-8 rounded-2xl border bg-primary/5">
            <h4 className="font-bold mb-4">Media Contact</h4>
            <p className="text-sm text-muted mb-6">For media inquiries, please contact our global communications team.</p>
            <div className="space-y-2 text-sm">
              <div className="font-bold">Email:</div>
              <div className="text-primary">contact@minematelferti.invalid</div>
              <div className="pt-4 font-bold">Phone:</div>
              <div className="text-muted">+44 (0)20 7903 2000</div>
            </div>
          </div>
          
          <div className="p-8 glass rounded-2xl border">
            <h4 className="font-bold mb-4">Media Assets</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="flex items-center gap-2 hover:text-primary transition-colors"><Newspaper size={16} /> Brand Guidelines</Link></li>
              <li><Link href="#" className="flex items-center gap-2 hover:text-primary transition-colors"><Newspaper size={16} /> Logo Package</Link></li>
              <li><Link href="#" className="flex items-center gap-2 hover:text-primary transition-colors"><Newspaper size={16} /> Executive Biographies</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
