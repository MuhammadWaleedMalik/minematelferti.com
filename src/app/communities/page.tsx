"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import {
  FaChevronLeft, FaChevronRight, FaTimes, FaCheck,
  FaUsers, FaComments, FaUserFriends, FaGlobe,
  FaCalendarAlt, FaClipboardList, FaLightbulb,
  FaChalkboardTeacher, FaHandshake, FaMicrophone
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
    console.log("Community form submitted:", formData);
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
            <h2 className="text-xl font-bold" style={{ color: BG_COLOR }}>Join Our Community</h2>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea name="message" rows={3} value={formData.message} onChange={handleChange} placeholder="Tell us about your interest in joining our community..." className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#260936]" />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: BG_COLOR }}>
                  {isSubmitting ? "Submitting..." : "Join Community"}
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
  imageUrl: "/9.png",
  alt: "CRU Community Platform",
};

// ============================================================================
// PAGE 2: Main Community Section
// ============================================================================
const mainCommunityData = {
  heading: "Connect. Collaborate. Grow.",
  subheading: "Join a global network of commodity market professionals",
  paragraph1: "CRU's community brings together industry experts, analysts, and decision-makers from across the global commodities markets. Share insights, discuss trends, and build lasting professional relationships that drive business success.",
  paragraph2: "Our community platform enables you to connect with peers facing similar challenges, exchange best practices, and stay informed about the latest market developments. Whether you're a trader, analyst, or executive, you'll find valuable perspectives and support within our network.",
  paragraph3: "Be part of a vibrant ecosystem where knowledge sharing accelerates growth and innovation.",
  ctaText: "Join Our Community",
  imageUrl: "https://www.crugroup.com/contentassets/fdd3f7866e0b4660b8eb8a80d7740481/mr_241001_cru_breakfast24_0088.jpg",
  alt: "Community networking",
};

// ============================================================================
// PAGE 3: Community Features Cards
// ============================================================================
const communityFeaturesData = [
  {
    id: 1,
    title: "Industry Forums",
    description: "Participate in moderated discussions on key commodity topics, market trends, and industry challenges.",
    icon: FaComments,
  },
  {
    id: 2,
    title: "Expert Webinars",
    description: "Access exclusive live and recorded sessions featuring CRU analysts and industry leaders.",
    icon: FaChalkboardTeacher,
  },
  {
    id: 3,
    title: "Peer Networking",
    description: "Connect with professionals from mining, metals, fertilizers, and energy sectors worldwide.",
    icon: FaUserFriends,
  },
  {
    id: 4,
    title: "Knowledge Base",
    description: "Access a library of whitepapers, case studies, and research shared by community members.",
    icon: FaClipboardList,
  },
  {
    id: 5,
    title: "Working Groups",
    description: "Join specialized groups focused on sustainability, digital transformation, and regulatory changes.",
    icon: FaHandshake,
  },
  {
    id: 6,
    title: "Events & Meetups",
    description: "Attend virtual and in-person gatherings to network and learn from industry peers.",
    icon: FaCalendarAlt,
  },
];

// ============================================================================
// PAGE 4: Upcoming Events Carousel
// ============================================================================
const eventsData = [
  { id: 1, title: "CRU World Aluminium Summit", subtitle: "London, UK", date: "May 12-14, 2026", imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" },
  { id: 2, title: "Steel Market Forum", subtitle: "Virtual Event", date: "Jun 8-10, 2026", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, title: "Fertilizer Industry Roundtable", subtitle: "Singapore", date: "Jul 15-17, 2026", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
  { id: 4, title: "Energy Transition Summit", subtitle: "Virtual Event", date: "Sep 22-24, 2026", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
  { id: 5, title: "Base Metals Conference", subtitle: "Toronto, Canada", date: "Oct 5-7, 2026", imageUrl: "https://www.crugroup.com/contentassets/611cbc5503d045bd8da60fec94c4bcc5/use-case-performance-evaluation-and-benchmarking-digital-analytics-data-visualisation-2.jpg" },
];

// ============================================================================
// PAGE 5: Member Testimonials Carousel
// ============================================================================
const testimonialsData = [
  { id: 1, name: "Sarah Johnson", role: "Commodity Analyst", company: "Global Metals Corp", text: "The CRU community has been invaluable for my professional growth. The insights shared by peers have helped me anticipate market shifts and make better decisions.", imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" },
  { id: 2, name: "Michael Chen", role: "Supply Chain Director", company: "Asia Fertilizers Ltd", text: "Connecting with other professionals facing similar challenges has opened new perspectives and solutions I wouldn't have found elsewhere.", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, name: "Elena Rodriguez", role: "Sustainability Lead", company: "Green Steel Initiative", text: "The working groups on decarbonisation have been particularly valuable. Real collaboration driving real change.", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
];

// ============================================================================
// PAGE 6: Why Join Us Section
// ============================================================================
const whyJoinData = {
  heading: "Why join our community?",
  benefits: [
    "Access exclusive market insights and analysis",
    "Connect with industry peers and experts",
    "Participate in member-only webinars and events",
    "Share knowledge and best practices",
    "Stay ahead of regulatory and market changes",
    "Build your professional network globally",
  ],
  imageUrl: "https://www.crugroup.com/contentassets/6d8be585acd746fd826c264c7a5b501b/data-intro-page2.jpg",
};

// ============================================================================
// PAGE 7: Clickable Image to Join Community
// ============================================================================
const clickableImageData = {
  imageUrl: "/10.png",
  alt: "Join Our Community - Click Here",
};

// ============================================================================
// PAGE 8: Success Stories Carousel
// ============================================================================
const successStoriesData = [
  { id: 1, title: "How Community Connections Led to New Partnerships", description: "A member's story of finding strategic partners through CRU networking events.", date: "Mar 15, 2026", imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg" },
  { id: 2, title: "From Member to Industry Thought Leader", description: "How active participation elevated one analyst's profile and career.", date: "Mar 10, 2026", imageUrl: "https://www.crugroup.com/contentassets/1f1d6807f44c4107a4427f428709118f/900x900_fla27.png" },
  { id: 3, title: "Collaborative Solutions for Supply Chain Challenges", description: "Working group members develop innovative approaches to logistics disruption.", date: "Mar 5, 2026", imageUrl: "https://www.crugroup.com/contentassets/a6b129f021fe4f90ad76a7b8ef37455c/900x900_n27eu_v3.png" },
  { id: 4, title: "Accelerating Sustainability Through Shared Knowledge", description: "How the community is driving ESG best practices across industries.", date: "Feb 28, 2026", imageUrl: "https://www.crugroup.com/contentassets/5647bb6cc2cf42cfa28858dff4c12f73/financial-graph-on-night-city-scape-with-tall-buildings-background-double-exposure.jpg" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function CommunitiesPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef2 = useRef<HTMLDivElement>(null);
  const scrollContainerRef3 = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [showLeftArrow2, setShowLeftArrow2] = useState(false);
  const [showRightArrow2, setShowRightArrow2] = useState(true);
  const [showLeftArrow3, setShowLeftArrow3] = useState(false);
  const [showRightArrow3, setShowRightArrow3] = useState(true);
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
    const container3 = scrollContainerRef3.current;

    if (container) {
      container.addEventListener("scroll", () => checkScroll(scrollContainerRef, setShowLeftArrow, setShowRightArrow));
      checkScroll(scrollContainerRef, setShowLeftArrow, setShowRightArrow);
    }
    if (container2) {
      container2.addEventListener("scroll", () => checkScroll(scrollContainerRef2, setShowLeftArrow2, setShowRightArrow2));
      checkScroll(scrollContainerRef2, setShowLeftArrow2, setShowRightArrow2);
    }
    if (container3) {
      container3.addEventListener("scroll", () => checkScroll(scrollContainerRef3, setShowLeftArrow3, setShowRightArrow3));
      checkScroll(scrollContainerRef3, setShowLeftArrow3, setShowRightArrow3);
    }

    return () => {
      if (container) container.removeEventListener("scroll", () => { });
      if (container2) container2.removeEventListener("scroll", () => { });
      if (container3) container3.removeEventListener("scroll", () => { });
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_COLOR }}>

      {/* ===== PAGE 1: Hero Image ===== */}
      <div className="w-full">
        <Image src={heroImage.imageUrl} alt={heroImage.alt} width={1920} height={500} className="w-full h-auto object-cover" priority />
      </div>

      {/* ===== PAGE 2: Main Community Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: 'white' }}>{mainCommunityData.heading}</h2>
            <p className="text-xl text-purple-300 mb-6">{mainCommunityData.subheading}</p>
            <p className="text-gray-300 leading-relaxed mb-4">{mainCommunityData.paragraph1}</p>
            <p className="text-gray-400 leading-relaxed mb-4">{mainCommunityData.paragraph2}</p>
            <p className="text-white leading-relaxed mb-6">{mainCommunityData.paragraph3}</p>
            <button onClick={() => setIsDemoModalOpen(true)} className="inline-block px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
              {mainCommunityData.ctaText} →
            </button>
          </div>
          <div className="flex-1">
            <Image src={mainCommunityData.imageUrl} alt={mainCommunityData.alt} width={600} height={450} className="w-full rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: Community Features Cards ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-12" style={{ color: 'white' }}>Community Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {communityFeaturesData.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.id} className="border-b-2 border-white p-6 hover:shadow-lg transition">
                  <div className="w-14 h-14 mb-4 rounded-full flex items-center justify-center bg-purple-900/30">
                    <Icon size={28} style={{ color: 'white' }} />
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'white' }}>{feature.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Upcoming Events Carousel ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>Upcoming Events</h2>
          <div className="relative">
            {showLeftArrow && (
              <button onClick={() => scroll("left", scrollContainerRef)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronLeft size={24} />
              </button>
            )}
            <div ref={scrollContainerRef} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {eventsData.map((event) => (
                <div key={event.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-48 overflow-hidden">
                    <Image src={event.imageUrl} alt={event.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800 mb-1">{event.title}</h3>
                    <p className="text-sm text-gray-500">{event.subtitle}</p>
                    <p className="text-xs text-purple-600 mt-2 font-semibold">{event.date}</p>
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

      {/* ===== PAGE 5: Member Testimonials Carousel ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>What Our Members Say</h2>
          <div className="relative">
            {showLeftArrow2 && (
              <button onClick={() => scroll("left", scrollContainerRef2)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition" style={{ color: BG_COLOR }}>
                <FaChevronLeft size={24} />
              </button>
            )}
            <div ref={scrollContainerRef2} className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {testimonialsData.map((testimonial) => (
                <div key={testimonial.id} className="flex-shrink-0 w-96 bg-white rounded-xl shadow-md overflow-hidden p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-purple-200">
                      <Image src={testimonial.imageUrl} alt={testimonial.name} width={48} height={48} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{testimonial.name}</h3>
                      <p className="text-xs text-gray-500">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm italic">"{testimonial.text}"</p>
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

      {/* ===== PAGE 6: Why Join Us Section ===== */}
      <section className="py-20" style={{ backgroundColor: BG_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <Image src={whyJoinData.imageUrl} alt="Why join CRU community" width={600} height={400} className="w-full rounded-xl shadow-lg" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: 'white' }}>{whyJoinData.heading}</h2>
            <ul className="space-y-3">
              {whyJoinData.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <FaCheck className="mt-1 text-green-500" />
                  <span className="text-gray-300">{benefit}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => setIsDemoModalOpen(true)} className="mt-8 px-8 py-3 rounded-lg font-semibold text-white bg-purple-500 hover:bg-purple-700 transition">
              Join Today →
            </button>
          </div>
        </div>
      </section>

      {/* ===== PAGE 7: Clickable Image to Join Community ===== */}
      <div className="w-full cursor-pointer" onClick={() => setIsDemoModalOpen(true)}>
        <Image src={clickableImageData.imageUrl} alt={clickableImageData.alt} width={1920} height={400} className="w-full h-auto object-cover" />
      </div>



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