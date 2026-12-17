import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="py-20 px-6 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">Get in <span className="gradient-text">Touch</span></h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Have a question about our services or need assistance? Our team is here to help you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <div className="space-y-6">
              <ContactInfoItem 
                icon={<Mail size={24} className="text-primary" />}
                title="Email Us"
                content="contact@minematelferti.invalid"
              />
              <ContactInfoItem 
                icon={<Phone size={24} className="text-secondary" />}
                title="Call Us"
                content="12345678"
              />
              <ContactInfoItem 
                icon={<MapPin size={24} className="text-accent" />}
                title="Visit Us"
                content="Chancery House, 53-64 Chancery Lane, London, WC2A 1QS"
              />
            </div>
          </div>

          <div className="p-8 glass rounded-2xl border">
            <h4 className="font-bold mb-4 text-primary">Office Hours</h4>
            <div className="space-y-2 text-sm text-muted">
              <div className="flex justify-between"><span>Monday - Friday</span><span>08:30 - 18:00 (GMT)</span></div>
              <div className="flex justify-between"><span>Saturday - Sunday</span><span>Closed</span></div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass p-10 rounded-3xl border shadow-2xl relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted">First Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-muted">Last Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted">Business Email</label>
              <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="contact@minematelferti.invalid" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted">Subject</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                <option>General Inquiry</option>
                <option>Market Data Subscription</option>
                <option>Consulting Request</option>
                <option>Press Inquiry</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-muted">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/80 transition-all flex items-center justify-center gap-2">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const ContactInfoItem = ({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) => (
  <div className="flex items-start gap-6">
    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">{icon}</div>
    <div>
      <div className="font-bold text-lg mb-1">{title}</div>
      <div className="text-muted leading-relaxed">{content}</div>
    </div>
  </div>
);
