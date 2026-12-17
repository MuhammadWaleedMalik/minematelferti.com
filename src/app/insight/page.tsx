"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { 
  FaChevronLeft, FaChevronRight, FaTimes, FaCheck, FaEnvelope, 
  FaLinkedin, FaTwitter, FaShare, FaArrowRight, FaChartLine, 
  FaLightbulb, FaChartBar, FaHeadset, FaLeaf, FaMicrochip, 
  FaEye, FaPenFancy, FaFileAlt
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";
const BG_COLOR = "#260936";

// ============================================================================
// POPUP MODAL COMPONENT (Same as Data Page)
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
    console.log("Demo request:", formData);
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
            <h2 className="text-xl font-bold" style={{ color: BG_COLOR }}>Request a Consultation</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes size={24} /></button>
          </div>
          <div className="p-6">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheck size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Request Submitted!</h3>
                <p className="text-gray-600">Our team will contact you within 24 hours.</p>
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
                  <textarea name="message" rows={3} value={formData.message} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: BG_COLOR }}>
                  {isSubmitting ? "Submitting..." : "Submit Request"}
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
  imageUrl: "/7.png",
  alt: "CRU Insight Platform",
};

// ============================================================================
// PAGE 2: Main Insight Section (Text Left, Image Right)
// ============================================================================
const mainInsightData = {
  heading: "Market intelligence that drives sustainable growth",
  paragraph1: "In today's dynamic global market, true insights come from seeing the full picture and confidently interpreting it without external influences. Our team's deep knowledge of real-world applications – from cost control to lowering carbon emissions and beyond – ensures you receive comprehensive and actionable insights that can provide value and drive growth for your business.",
  paragraph2: "Our commitment to independence is more than just our ownership model – it's our culture. We provide our experts with the time and resources they need to collaborate, develop their thinking, and challenge each other's ideas. This collaborative approach fosters a thorough and unbiased analysis, ensuring you're able to make informed decisions with confidence.",
  paragraph3: "Partner with us to unlock a deeper understanding of commodity markets. Together, we'll uncover opportunities and drive sustainable growth.",
  ctaText: "Learn more about CRU Insight",
  imageUrl: "https://www.crugroup.com/contentassets/d8700bf8ebca49f0b40e304d38bf150d/insight-intro-page-large-mining-truck-at-a-mining-site2.jpg",
  alt: "Market intelligence that drives sustainable growth",
};

// ============================================================================
// PAGE 3: Insight Cards (6 cards)
// ============================================================================
const insightCardsData = [
  {
    id: 1,
    title: "Expert Interpretation of Market Data and Events",
    description: "CRU experts turn market data into clear insights: identify drivers, assess impacts and spot risks and opportunities across commodity markets.",
    ctaText: "Learn More",
    icon: FaEye,
  },
  {
    id: 2,
    title: "Market and Industry Trends and Themes",
    description: "Actionable analysis of commodity market trends, drivers and themes from CRU to inform strategy and risk management.",
    ctaText: "Learn More",
    icon: FaChartLine,
  },
  {
    id: 3,
    title: "Forecasts and Scenarios",
    description: "Navigate Commodity Markets with Timely Forecasts and Strategic Scenarios",
    ctaText: "Learn More",
    icon: FaPenFancy,
  },
  {
    id: 4,
    title: "Specialist Analyst Support",
    description: "Tailored analyst support from CRU experts and proprietary data to strengthen decisions and stakeholder engagement.",
    ctaText: "Learn More",
    icon: FaHeadset,
  },
  {
    id: 5,
    title: "Economic and Sustainability Policy and Regulation",
    description: "CRU offers a comprehensive suite of economic and sustainability insights that enable businesses to navigate the complex and rapidly evolving landscape of climate change and the energy transition.",
    ctaText: "Learn More",
    icon: FaLeaf,
  },
  {
    id: 6,
    title: "Clean Technologies",
    description: "Stay ahead in navigating the sustainable energy landscape and make informed decisions with insights about clean technology.",
    ctaText: "Learn More",
    icon: FaMicrochip,
  },
];

// ============================================================================
// PAGE 4: Thought Leadership Carousel
// ============================================================================
const thoughtLeadershipData = [
  { id: 1, title: "The Future of Green Steel", subtitle: "How low-carbon production is reshaping the steel industry", date: "Apr 20, 2026", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
  { id: 2, title: "Energy Transition Metals Outlook", subtitle: "Copper, lithium and nickel demand projections to 2030", date: "Apr 15, 2026", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/urban-housing-sprawl-picture-taken-from-a-birds-eye-view.jpg" },
  { id: 3, title: "Carbon Border Adjustment Mechanism", subtitle: "Impact on global trade and commodity flows", date: "Apr 10, 2026", imageUrl: "https://www.crugroup.com/globalassets/news/hugh-greene_pr.jpg" },
  { id: 4, title: "Circular Economy in Batteries", subtitle: "Recycling and second-life applications", date: "Apr 5, 2026", imageUrl: "https://www.crugroup.com/globalassets/communities/thought-leadership/middle-east-conflict-puts-merchant-slab-supply-at-risk/stacks-of-hot-slab.jpg" },
];

// ============================================================================
// PAGE 5: Why Choose Us Section
// ============================================================================
const whyChooseData = {
  heading: "Why choose us?",
  description: "Gain unparalleled market intelligence with CRU Solutions. Our experts provide comprehensive, unbiased insights into commodity markets, helping you make informed decisions and drive sustainable growth. Partner with us to unlock understanding and uncover opportunities.",
  imageUrl: "https://www.crugroup.com/contentassets/6d8be585acd746fd826c264c7a5b501b/data-intro-page2.jpg",
};

// ============================================================================
// PAGE 6: Browse More Content Carousel
// ============================================================================
const browseMoreData = [
  { id: 1, title: "Data Services", subtitle: "Access comprehensive market data", date: "Featured", imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" },
  { id: 2, title: "Strategy Consulting", subtitle: "Custom strategic advisory", date: "Featured", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, title: "Communities", subtitle: "Connect with industry peers", date: "Featured", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
  { id: 4, title: "Commodities", subtitle: "Deep dive into specific markets", date: "Featured", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
];

// ============================================================================
// PAGE 7: Clickable Image with Demo Popup
// ============================================================================
const clickableImageData = {
  imageUrl: "/8.png",
  alt: "Request a Consultation - Click Here",
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function InsightPage() {
  const router = useRouter();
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

      {/* ===== PAGE 2: Main Insight Section (Text Left, Image Right) ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: 'white' }}>{mainInsightData.heading}</h2>
            <p className="text-gray-300 leading-relaxed mb-4">{mainInsightData.paragraph1}</p>
            <p className="text-gray-400 leading-relaxed mb-4">{mainInsightData.paragraph2}</p>
            <p className="text-white leading-relaxed mb-6">{mainInsightData.paragraph3}</p>
            <button onClick={() => setIsDemoModalOpen(true)} className="inline-block px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
              {mainInsightData.ctaText} →
            </button>
          </div>
          <div className="flex-1">
            <Image src={mainInsightData.imageUrl} alt={mainInsightData.alt} width={600} height={450} className="w-full rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: Insight Cards (6 cards) ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insightCardsData.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.id} className="border-b-2 border-white p-6 hover:shadow-lg transition">
            
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'white' }}>{card.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{card.description}</p>
            
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Thought Leadership Carousel ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>Gain top-tier insights with CRU's thought-leadership:</h2>
          <div className="relative">
            {showLeftArrow && (
              <button onClick={() => scroll("left", scrollContainerRef)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronLeft size={24} />
              </button>
            )}
            <div ref={scrollContainerRef} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {thoughtLeadershipData.map((item) => (
                <div key={item.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-48 overflow-hidden">
                    <Image src={item.imageUrl} alt={item.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.subtitle}</p>
                    <p className="text-xs text-gray-400 mt-2">{item.date}</p>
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

      {/* ===== PAGE 5: Why Choose Us Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <Image src={whyChooseData.imageUrl} alt="Why choose CRU" width={600} height={400} className="w-full rounded-xl shadow-lg" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: 'white' }}>{whyChooseData.heading}</h2>
            <p className="text-gray-300 leading-relaxed mb-6">{whyChooseData.description}</p>
            <button onClick={() => setIsDemoModalOpen(true)} className="px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
              Learn More →
            </button>
          </div>
        </div>
      </section>



  {/* ===== PAGE 7: Clickable Image with Demo Popup ===== */}
      <div className="w-full cursor-pointer" onClick={() => setIsDemoModalOpen(true)}>
        <Image src={clickableImageData.imageUrl} alt={clickableImageData.alt} width={1920} height={400} className="w-full h-auto object-cover" />
      </div>

      {/* ===== PAGE 6: Browse More Content Carousel ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>Browse more content</h2>
          <div className="relative">
            {showLeftArrow2 && (
              <button onClick={() => scroll("left", scrollContainerRef2)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronLeft size={24} />
              </button>
            )}
            <div ref={scrollContainerRef2} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {browseMoreData.map((item) => (
                <div key={item.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-48 overflow-hidden">
                    <Image src={item.imageUrl} alt={item.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.subtitle}</p>
                    <p className="text-xs text-purple-600 mt-2 font-semibold">{item.date}</p>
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

    
      {/* Demo Request Modal */}
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}