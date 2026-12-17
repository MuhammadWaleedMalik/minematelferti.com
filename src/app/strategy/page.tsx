"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { 
  FaChevronLeft, FaChevronRight, FaTimes, FaCheck, 
  FaChartLine, FaHandshake, FaGavel, FaChartBar, 
  FaLeaf, FaUsers, FaLightbulb, FaFileAlt, FaGlobe,
  FaEnvelope, FaLinkedin, FaTwitter, FaShare
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const BG_COLOR = "#260936";
const ACCENT_COLOR = "#e8a735";

// ============================================================================
// POPUP MODAL COMPONENT
// ============================================================================
interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    jobTitle: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Strategy consultation request:", formData);
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      setFormData({ firstName: "", lastName: "", email: "", company: "", phone: "", jobTitle: "", message: "" });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 transition-opacity" onClick={onClose}></div>
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-bold" style={{ color: BG_COLOR }}>Request Strategy Consultation</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes size={24} /></button>
          </div>
          <div className="p-6">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheck size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Request Submitted!</h3>
                <p className="text-gray-600">Our strategy team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                  <input type="text" name="company" required value={formData.company} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea name="message" rows={3} value={formData.message} onChange={handleChange} placeholder="Tell us about your strategic challenges..." className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: BG_COLOR }}>
                  {isSubmitting ? "Submitting..." : "Request Consultation"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 1: Hero Image
// ============================================================================
const heroImage = {
  imageUrl: "/21.png",
  alt: "CRU Strategy Platform",
};

// ============================================================================
// PAGE 2: Main Strategy Section
// ============================================================================
const mainStrategyData = {
  heading: "Strategy",
  subheading: "Navigating whatever comes",
  description: "Experience counts. CRU has the strongest pedigree in advising the world's biggest technological and industrial businesses on game-changing strategies.",
  paragraph1: "We have advised thousands of organisations through countless scenarios - from discussing technological shifts needed to lower carbon emissions, to ensuring compliance with upcoming policy changes - all while taking care of their bottom line. Wherever your ultimate vision lies, we'll use our experience to guide you there.",
  ctaText: "Talk to our strategy team",
  imageUrl: "https://www.crugroup.com/globalassets/strategy-sub-brand/strategy-sub-brand-low-emission-ammonia-flying-up-the-hype-cycle2-2-1-2.jpg",
  alt: "Ship and containers in the sea",
};

// ============================================================================
// PAGE 3: Strategy Capabilities Cards
// ============================================================================
const capabilitiesData = [
  {
    id: 1,
    title: "Strategy Development",
    description: "Avoid costly mistakes, lead with thought, plan ahead, and foster alignment for impactful strategies.",
    ctaText: "Learn More",
    icon: FaChartLine,
  },
  {
    id: 2,
    title: "Negotiation Support",
    description: "Partner with CRU for reliable information and market intelligence for negotiation support. Leverage our expertise and insights to foster collaboration and make informed decisions in competitive markets.",
    ctaText: "Learn More",
    icon: FaHandshake,
  },
  {
    id: 3,
    title: "Expert Witness",
    description: "CRU can support your business with legal complexities by providing expert witness services, backed up by robust data and forecasts.",
    ctaText: "Learn More",
    icon: FaGavel,
  },
  {
    id: 4,
    title: "Valuation",
    description: "Navigate commodity market complexities confidently with CRU's reliable and independent valuations. Gain insights for informed decision-making and thrive in dynamic markets.",
    ctaText: "Learn More",
    icon: FaChartBar,
  },
  {
    id: 5,
    title: "Sustainability",
    description: "With a robust toolkit of data, expertise and strategic insights, we support our clients across diverse challenges, from net zero roadmaps and product marketing strategies to raw materials sourcing, industry benchmarking, scenario analysis and planning.",
    ctaText: "Learn More",
    icon: FaLeaf,
  },
];

// ============================================================================
// PAGE 4: Our Previous Work Carousel
// ============================================================================
const previousWorkData = [
  { id: 1, title: "Global Steel Manufacturer", description: "Strategic transformation roadmap for decarbonisation", year: "2025", imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" },
  { id: 2, title: "Major Mining Company", description: "Asset valuation and portfolio optimization", year: "2025", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, title: "International Trading Firm", description: "Market entry strategy for emerging commodities", year: "2024", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
  { id: 4, title: "Government Agency", description: "Policy framework for energy transition", year: "2024", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
  { id: 5, title: "Fertilizer Producer", description: "Supply chain resilience strategy", year: "2024", imageUrl: "https://www.crugroup.com/contentassets/611cbc5503d045bd8da60fec94c4bcc5/use-case-performance-evaluation-and-benchmarking-digital-analytics-data-visualisation-2.jpg" },
  { id: 6, title: "Investment Bank", description: "Commodity price forecasting model development", year: "2023", imageUrl: "https://www.crugroup.com/contentassets/6d8be585acd746fd826c264c7a5b501b/data-intro-page2.jpg" },
];

// ============================================================================
// PAGE 5: Why Choose Us Section
// ============================================================================
const whyChooseData = {
  heading: "Why choose us?",
  description: "At CRU, we offer a suite of comprehensive solution services designed to empower various stakeholders in rapidly-evolving markets. Our unwavering commitment to delivering unparalleled insights and data-driven solutions enables you to make informed decisions, refine your strategies, and maintain a competitive edge.",
  ctaText: "Learn more about our solutions",
  imageUrl: "https://www.crugroup.com/contentassets/9d7ca817c0a949129218918653d19c3a/meet-the-consultants-world-map-2.jpg",
};

// ============================================================================
// PAGE 6: Featured Content Carousel
// ============================================================================
const featuredContentData = [
  { id: 1, title: "CRU Special Reports", subtitle: "Specialist Insight into Emerging and Niche Commodity Trends", category: "Solutions", imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" },
  { id: 2, title: "Energy Transition Report", subtitle: "Decarbonisation pathways for heavy industries", category: "Insights", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, title: "Carbon Markets Update", subtitle: "CBAM implementation and compliance strategies", category: "Analysis", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
  { id: 4, title: "Battery Materials Outlook", subtitle: "Supply and demand forecasts to 2030", category: "Research", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
];

// ============================================================================
// PAGE 7: Contact Section
// ============================================================================
const contactData = {
  heading: "Find Out More About CRU's Services",
  description: "CRU's unique services are the product of both our in-depth understanding of the markets and close contact with our customers. We want to hear from you.",
  address: "1st Floor, MidCity Place, 71 High Holborn, London, WC1V 6EA, United Kingdom",
  phone: "12345678",
  email: "contact@minematelferti.invalid",
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function StrategyPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef2 = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [showLeftArrow2, setShowLeftArrow2] = useState(false);
  const [showRightArrow2, setShowRightArrow2] = useState(true);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const scroll = (direction: "left" | "right", containerRef: React.RefObject<HTMLDivElement | null>) => {
    if (containerRef.current) {
      const scrollAmount = 350;
      containerRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const checkScroll = (containerRef: React.RefObject<HTMLDivElement | null>, setLeft: (val: boolean) => void, setRight: (val: boolean) => void) => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setLeft(scrollLeft > 0);
      setRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    const container2 = scrollContainerRef2.current;
    
    if (container) {
      container.addEventListener("scroll", () => checkScroll(scrollContainerRef, setShowLeftArrow, setShowRightArrow));
      checkScroll(scrollContainerRef, setShowLeftArrow, setShowRightArrow);
    }
    if (container2) {
      container2.addEventListener("scroll", () => checkScroll(scrollContainerRef2, setShowLeftArrow2, setShowRightArrow2));
      checkScroll(scrollContainerRef2, setShowLeftArrow2, setShowRightArrow2);
    }
    
    return () => {
      if (container) container.removeEventListener("scroll", () => {});
      if (container2) container2.removeEventListener("scroll", () => {});
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_COLOR }}>
      
      {/* ===== PAGE 1: Hero Image ===== */}
      <div className="w-full">
        <Image src={heroImage.imageUrl} alt={heroImage.alt} width={1920} height={500} className="w-full h-auto object-cover" priority />
      </div>

      {/* ===== SHARE BUTTONS ===== */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-end gap-3">
        <span className="text-gray-400 text-sm">Share:</span>
        <button className="text-gray-400 hover:text-purple-400"><FaEnvelope size={18} /></button>
        <button className="text-gray-400 hover:text-purple-400"><FaLinkedin size={18} /></button>
        <button className="text-gray-400 hover:text-purple-400"><FaTwitter size={18} /></button>
        <button className="text-gray-400 hover:text-purple-400"><FaShare size={18} /></button>
      </div>

      {/* ===== PAGE 2: Main Strategy Section ===== */}
      <section className="py-12" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: 'white' }}>{mainStrategyData.heading}</h1>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4" style={{ color: ACCENT_COLOR }}>{mainStrategyData.subheading}</h2>
              <p className="text-gray-300 text-lg mb-6">{mainStrategyData.description}</p>
              <p className="text-gray-400 leading-relaxed mb-6">{mainStrategyData.paragraph1}</p>
              <button onClick={() => setIsDemoModalOpen(true)} className="inline-block px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
                {mainStrategyData.ctaText} →
              </button>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <Image src={mainStrategyData.imageUrl} alt={mainStrategyData.alt} width={600} height={450} className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: Strategy Capabilities Cards ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-12" style={{ color: 'white' }}>Our capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilitiesData.map((capability) => {
              const Icon = capability.icon;
              return (
                <div key={capability.id} className="border-b-2 border-white p-6 hover:shadow-lg transition">
            
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'white' }}>{capability.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{capability.description}</p>
            
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Our Previous Work Carousel ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>Our previous work</h2>
          <p className="text-gray-300 mb-8 text-lg">We work with companies, financials, governments and associations from all over the world, and have done since our founding in 1969.</p>
          <p className="text-gray-400 mb-8">The following is a small sample of the hundreds of bespoke projects we execute every year across different industries, commodities and practice areas.</p>
          
          <div className="relative">
            {showLeftArrow && (
              <button onClick={() => scroll("left", scrollContainerRef)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronLeft size={24} />
              </button>
            )}
            <div ref={scrollContainerRef} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {previousWorkData.map((work) => (
                <div key={work.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-48 overflow-hidden">
                    <Image src={work.imageUrl} alt={work.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{work.title}</h3>
                    <p className="text-sm text-gray-500">{work.description}</p>
                    <p className="text-xs text-purple-600 mt-2 font-semibold">{work.year}</p>
                  </div>
                </div>
              ))}
            </div>
            {showRightArrow && (
              <button onClick={() => scroll("right", scrollContainerRef)} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronRight size={24} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ===== PAGE 5: Meet the Consultants Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8" style={{ color: 'white' }}>Meet the consultants</h2>
          <button onClick={() => setIsDemoModalOpen(true)} className="px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
            Meet Our Team →
          </button>
        </div>
      </section>

      {/* ===== PAGE 6: Why Choose Us Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <Image src={whyChooseData.imageUrl} alt="Why choose CRU" width={600} height={400} className="w-full rounded-xl shadow-lg" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: 'white' }}>{whyChooseData.heading}</h2>
            <p className="text-gray-300 leading-relaxed mb-6">{whyChooseData.description}</p>
            <button onClick={() => setIsDemoModalOpen(true)} className="px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
              {whyChooseData.ctaText} →
            </button>
          </div>
        </div>
      </section>

      {/* ===== PAGE 7: Featured Content Carousel ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>Featured Content</h2>
          <div className="relative">
            {showLeftArrow2 && (
              <button onClick={() => scroll("left", scrollContainerRef2)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronLeft size={24} />
              </button>
            )}
            <div ref={scrollContainerRef2} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {featuredContentData.map((content) => (
                <div key={content.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-48 overflow-hidden">
                    <Image src={content.imageUrl} alt={content.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-purple-600 font-semibold mb-1">{content.category}</p>
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{content.title}</h3>
                    <p className="text-sm text-gray-500">{content.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
            {showRightArrow2 && (
              <button onClick={() => scroll("right", scrollContainerRef2)} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronRight size={24} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ===== PAGE 8: Contact Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-purple-900/30 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: 'white' }}>{contactData.heading}</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">{contactData.description}</p>
                <button onClick={() => setIsDemoModalOpen(true)} className="px-6 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
                  Contact Us →
                </button>
              </div>
              <div>
                <div className="space-y-3 text-gray-300">
                  <p><strong className="text-white">Head Office</strong><br />{contactData.address}</p>
                  <p><strong className="text-white">Phone</strong><br />{contactData.phone}</p>
                  <p><strong className="text-white">Email</strong><br />{contactData.email}</p>
                  <p className="text-sm text-gray-400 pt-2">ISO 27001 Accreditation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Consultation Modal */}
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}