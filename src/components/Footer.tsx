import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#1a2b4a] to-[#145a5a] text-white pt-20 pb-10 px-6">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
        
        {/* Head Office Section */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold">Head Office</h4>
          <div className="text-sm space-y-2 text-white/90 leading-relaxed">
            <p>1st Floor, MidCity Place</p>
            <p>71 High Holborn</p>
            <p>London</p>
            <p>WC1V 6EA</p>
            <p>United Kingdom</p>
          </div>
          <p className="text-sm font-bold pt-4">+44 20 7903 2000</p>
          
          {/* ISO Logo Placeholder */}
          <div className="pt-4">
            <div className="w-24 h-24 bg-white/10 flex items-center justify-center rounded border border-white/20">
              <span className="text-[10px] text-center font-bold">ISO 27001<br/>Certified</span>
            </div>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-6">
          <ul className="space-y-6 text-sm font-medium">
            <li><Link href="/history" className="hover:text-white/70 transition-colors">Our History</Link></li>
            <li><Link href="/leadership" className="hover:text-white/70 transition-colors">Leadership Team</Link></li>
            <li><Link href="/locations" className="hover:text-white/70 transition-colors">Locations</Link></li>
            <li><Link href="/approach" className="hover:text-white/70 transition-colors">Our Approach</Link></li>
            <li><Link href="/careers" className="hover:text-white/70 transition-colors">Careers</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-6">
          <ul className="space-y-6 text-sm font-medium">
            <li><Link href="/online" className="hover:text-white/70 transition-colors">CRU Online</Link></li>
            <li><Link href="/preferences" className="hover:text-white/70 transition-colors">Preference Centre</Link></li>
            <li><Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white/70 transition-colors">Terms and Conditions</Link></li>
            <li><Link href="/press" className="hover:text-white/70 transition-colors">Press and Media</Link></li>
          </ul>
        </div>

        {/* Find Out More Section */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold leading-tight">Find Out More About MF&apos;s Services</h4>
          <p className="text-sm text-white/80 leading-relaxed">
            MF&apos;s unique services are the product of both our in-depth understanding of the markets and close contact with our customers. We want to hear from you.
          </p>
          <div className="pt-4">
            <Link 
              href="/contact" 
              className="inline-block px-10 py-3 bg-white text-[#1a5a5a] font-bold rounded-lg hover:bg-gray-100 transition-all shadow-xl"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-white/50">
        <div className="flex gap-8">
          <span>&copy; {new Date().getFullYear()} MF. All rights reserved.</span>
          <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
          <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
        </div>
        <div className="text-center md:text-right">
          Registered in England and Wales. Company No. 0000000.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

