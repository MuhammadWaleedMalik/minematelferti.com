"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes, FaCheck, FaEnvelope, FaUser, FaBuilding, FaPhone, FaChartLine, FaDatabase, FaFileAlt, FaGlobe, FaLeaf } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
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
    // Simulate API call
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
            <h2 className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>Request a Demo</h2>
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
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                  <input type="text" name="company" required value={formData.company} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea name="message" rows={3} value={formData.message} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: PRIMARY_COLOR }}>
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
  imageUrl: "/5.png",
  alt: "CRU Data Platform",
};

// ============================================================================
// PAGE 2: Text Left with Image Right
// ============================================================================
const page2Data = {
  heading: "Data you can trust",
  paragraph1: "As the pace of global change accelerates, we constantly iterate our technology to improve access to our data. So, whether you integrate data into your systems with our API or use the CRU DataLab analytics platform, you can extract maximum value from CRU's standardisation of data.",
  paragraph2: "Our commitment to providing quality data ensures you have the insights needed to make informed decisions and stay ahead in ever-evolving commodities markets. Partner with us and experience standardisation of data that works for you, enabling your success across your operations.",
  ctaText: "Request a Demo",
  imageUrl: "https://www.crugroup.com/contentassets/6d8be585acd746fd826c264c7a5b501b/data-intro-page2.jpg",
  alt: "Data you can trust",
};

// ============================================================================
// PAGE 3: Flexible Delivery Options (Bullet Points)
// ============================================================================
const page3Data = {
  heading: "Flexible delivery options to fit your workflow",
  subheading: "Access and customise CRU's data the way you want",
  deliveryOptions: [
    { icon: FaChartLine, title: "CRU DataLab", description: "for interactive analysis and visualisation" },
    { icon: FaDatabase, title: "API integration", description: "for seamless data feeds into your systems" },
    { icon: FaFileAlt, title: "Excel plug-ins", description: "for faster insight" },
    { icon: FaGlobe, title: "CRU Asset Platform", description: "for web-based benchmarking and scenario planning" },
  ],
  closingText: "Whether you're a trader, analyst or strategic decision-maker, our data quality and delivery options empower you to work smarter.",
  benefitsHeading: "Turn data quality into decisions",
  benefits: [
    "Benchmark prices, indexes and market trends",
    "Identify supply and demand gaps",
    "Evaluate asset performance in terms of costs and emissions",
    "Support ESG reporting and compliance",
    "Forecast global macro and commodity trends",
  ],
  whyHeading: "Why CRU?",
  whyPoints: [
    "50+ years of industry leadership",
    "Expert transparent methodologies and proprietary models",
    "Independent and unbiased market analysis",
    "Trusted by governments, Fortune 500s and institutional investors",
  ],
};

// ============================================================================
// PAGE 4: Blog Cards (3 per row)
// ============================================================================
const blogData = [
  {
    id: 1,
    title: "Prices and Indices",
    description: "Expert commodity prices and indices for steel, aluminium, battery materials, base metals and fertilizers - global coverage from CRU.",
    ctaText: "Learn More",
    icon: FaChartLine,
  },
  {
    id: 2,
    title: "Supply and Demand",
    description: "We provide you with crucial consumption, production, capacity, trade, market balance and inventory data across the mining, metals, fertilizer and battery value chains.",
    ctaText: "Learn More",
    icon: FaDatabase,
  },
  {
    id: 3,
    title: "Asset Data: Supply, Costs, Emissions and Valuations",
    description: "Our detailed insights into costs, production, emissions performance and valuations empower you to make informed decisions and drive your business forward.",
    ctaText: "Learn More",
    icon: FaFileAlt,
  },
  {
    id: 4,
    title: "Macroeconomic and End-use Demand and Cost Drivers",
    description: "International macroeconomic analysis empowering your decision making. CRU's macroeconomic analysis enables you to make informed choices, mitigate risks, and seize opportunities across the global commodities markets.",
    ctaText: "Learn More",
    icon: FaGlobe,
  },
  {
    id: 5,
    title: "Energy Transition and Decarbonisation",
    description: "Explore integrated ET&D data on emissions, power systems, carbon prices, clean technologies and metals demand to quantify the energy transition.",
    ctaText: "Learn More",
    icon: FaLeaf,
  },
];

// ============================================================================
// PAGE 5: Clickable Image with Demo Popup
// ============================================================================
const clickableImageData = {
  imageUrl: "/6.png",
  alt: "Request a Demo - Click Here",
};

// ============================================================================
// PAGE 6: Horizontal Scrollable News Cards
// ============================================================================
const newsData = [
  { id: 1, title: "Steel Market Outlook 2026", subtitle: "Global trends and forecasts", date: "Apr 15, 2026", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
  { id: 2, title: "Aluminium Price Forecast", subtitle: "Q2 2026 Analysis", date: "Apr 10, 2026", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, title: "Fertilizer Market Update", subtitle: "Supply chain disruptions", date: "Apr 5, 2026", imageUrl: "https://gateway.eu.on24.com/media/cv/video_library/client/10/31/54/8/rt/18/63/59/rt/crisisinthemiddleeast-whatdoesitmeanfortheenergytransition26may2026on24_vFvvA.jpg" },
  { id: 4, title: "Energy Transition Report", subtitle: "Decarbonisation pathways", date: "Mar 28, 2026", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
  { id: 5, title: "Base Metals Review", subtitle: "Copper, zinc, nickel", date: "Mar 20, 2026", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/urban-housing-sprawl-picture-taken-from-a-birds-eye-view.jpg" },
  { id: 6, title: "Carbon Markets Update", subtitle: "CBAM implementation", date: "Mar 15, 2026", imageUrl: "https://www.crugroup.com/contentassets/611cbc5503d045bd8da60fec94c4bcc5/use-case-performance-evaluation-and-benchmarking-digital-analytics-data-visualisation-2.jpg" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function DataPage() {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll();
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#260936]">
      
      {/* ===== PAGE 1: Hero Image ===== */}
      <div className="w-full">
        <Image src={heroImage.imageUrl} alt={heroImage.alt} width={1920} height={500} className="w-full h-auto object-cover" priority />
      </div>

      {/* ===== PAGE 2: Text Left with Image Right & Demo Button ===== */}
      <section className="py-20 bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <Image src={page2Data.imageUrl} alt={page2Data.alt} width={600} height={450} className="w-full rounded-xl shadow-lg" />
          </div>

          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'white' }}>{page2Data.heading}</h2>
            <p className="text-gray-200 leading-relaxed mb-4">{page2Data.paragraph1}</p>
            <p className="text-gray-400 leading-relaxed mb-6">{page2Data.paragraph2}</p>
            <button onClick={() => setIsDemoModalOpen(true)} className="inline-block px-8 py-3 rounded-lg font-semibold text-white bg-purple-400 hover:bg-purple-800 transition hover:opacity-90" >
              {page2Data.ctaText} →
            </button>
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: Flexible Delivery Options & Benefits ===== */}
      <section className="py-20  bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-4" style={{ color: 'white' }}>{page3Data.heading}</h2>
          <p className="text-left  text-white mb-12">{page3Data.subheading}</p>
          
          <div className="grid grid-cols-1  lg:grid-cols-1 gap-6 mb-12">
            {page3Data.deliveryOptions.map((option, idx) => {
              const Icon = option.icon;
              return (
                <div key={idx} className=" bg-[#260936] p-6 rounded-xl shadow-md text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-left justify-left" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                    <Icon size={32} style={{ color: 'white' }} />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: 'white' }}>{option.title}</h3>
                  <p className="text-white text-sm">{option.description}</p>
                </div>
              );
            })}
          </div>
          
          <p className="text-center text-gray-700 mb-12 italic">{page3Data.closingText}</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-12">
            <div className=" bg-[#260936] p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'white' }}>{page3Data.benefitsHeading}</h3>
              <ul className="space-y-3">
                {page3Data.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3"><FaCheck className="mt-1 text-green-500" /><span className="text-white">{benefit}</span></li>
                ))}
              </ul>
            </div>
            <div className=" bg-[#260936] p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'white' }}>{page3Data.whyHeading}</h3>
              <ul className="space-y-3">
                {page3Data.whyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3"><FaCheck className="mt-1 text-green-500" /><span className="text-white">{point}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Blog Cards (3 per row) ===== */}
      <section className="py-20 bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-12" style={{ color: 'white' }}>Learn more about CRU Data</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogData.map((blog) => {
              const Icon = blog.icon;
              return (
                <div key={blog.id} className=" bg-[#260936] rounded-none border-b-2  border-white p-6 hover:shadow-lg transition-shadow">

                  <h3 className="text-xl font-bold mb-3" style={{ color: 'white' }}>{blog.title}</h3>
                  <p className="text-white text-sm">{blog.description}</p>

                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PAGE 5: Clickable Image with Demo Popup ===== */}
      <div className="w-full cursor-pointer" onClick={() => setIsDemoModalOpen(true)}>
        <Image src={clickableImageData.imageUrl} alt={clickableImageData.alt} width={1920} height={400} className="w-full h-auto object-cover" />
      </div>

      {/* ===== PAGE 6: Horizontal Scrollable News Cards ===== */}
      <section className="py-20 bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8" style={{ color: 'white' }}>Latest News & Insights</h2>
          <div className="relative">
            {showLeftArrow && (<button onClick={() => scroll("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: PRIMARY_COLOR }}><FaChevronLeft size={24} /></button>)}
            <div ref={scrollContainerRef} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {newsData.map((news) => (
                <div key={news.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-48 overflow-hidden"><Image src={news.imageUrl} alt={news.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                  <div className="p-4"><h3 className="font-bold text-lg text-gray-800 mb-1">{news.title}</h3><p className="text-sm text-gray-500">{news.subtitle}</p><p className="text-xs text-gray-400 mt-2">{news.date}</p></div>
                </div>
              ))}
            </div>
            {showRightArrow && (<button onClick={() => scroll("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: PRIMARY_COLOR }}><FaChevronRight size={24} /></button>)}
          </div>
        </div>
      </section>

      {/* Demo Request Modal */}
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      <style jsx>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
    </div>
  );
}