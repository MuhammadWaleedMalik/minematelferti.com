"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const BG_COLOR = "#260936";

// ============================================================================
// IMAGES ARRAY - All images come from this single array
// ============================================================================
const solutionsImages = [
  {
    id: 1,
    imageUrl: "/11.png",
    alt: "CRU Solutions - Market Intelligence",
  },
  {
    id: 2,
    imageUrl: "/12.png",
    alt: "CRU Solutions - Strategic Consulting",
  },
  {
    id: 3,
    imageUrl: "/13.png",
    alt: "CRU Solutions - Data Analytics",
  }
  
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function SolutionsPage() {
  const router = useRouter();

  const handleImageClick = () => {
    router.push("/pricing");
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'white' }}>
      
     
     
      {/* Clickable Images */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {solutionsImages.map((image) => (
          <div 
            key={image.id} 
            className="mb-8 cursor-pointer hover:opacity-90 transition"
            onClick={handleImageClick}
          >
            <Image
              src={image.imageUrl}
              alt={image.alt}
              width={1920}
              height={500}
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
}