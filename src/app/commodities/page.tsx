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
const commoditiesImages = [
  {
    id: 1,
    imageUrl: "/14.png",
    alt: "CRU Commodities - Steel & Raw Materials",
  },
  {
    id: 2,
    imageUrl: "/16.png",
    alt: "CRU Commodities - Aluminium & Base Metals",
  },
  {
    id: 3,
    imageUrl: "/17.png",
    alt: "CRU Commodities - Fertilizers & Agriculture",
  }
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function CommoditiesPage() {
  const router = useRouter();

  const handleImageClick = () => {
    router.push("/pricing");
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'white' }}>



      {/* Clickable Images */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {commoditiesImages.map((image) => (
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