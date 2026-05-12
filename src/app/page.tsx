"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight, FaPlay } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";

// ============================================================================
// PAGE 1: Hero Image (Clickable to Signup)
// ============================================================================
const heroImage = {
  imageUrl: "/1.png",
  alt: "Welcome Banner",
  link: "/register",
};

// ============================================================================
// PAGE 2: Three Cards with Hover Effect
// ============================================================================
const cardsData = [
  {
    id: 1,
    title: "Content",
    description: "Understand the potential impacts CBAM will have on steel, aluminium and fertilizer markets",
    link: "/content/cbam-impacts",
  },
  {
    id: 2,
    title: "Content",
    description: "Explore current hot topics for commodity markets",
    link: "/content/hot-topics",
  },
  {
    id: 3,
    title: "Article",
    description: "Middle East conflict puts merchant slab supply at risk",
    link: "/content/middle-east-conflict",
  },
];

// ============================================================================
// PAGE 3: Featured Event (Text Left, Image Right)
// ============================================================================
const featuredEventData = {
  heading: "Featured Event",
  title: "CRU World Aluminium Summit 2026",
  date: "12-14 May 2026 - London, UK",
  ctaText: "Sign Up Now",
  ctaLink: "/register",
  imageUrl: "https://www.crugroup.com/contentassets/cc029e554cc246ea932ae983f40778b0/mr_250513_w-a-ss_0116.jpg",
  alt: "CRU World Aluminium Summit",
};

// ============================================================================
// PAGE 4: Full Width Image
// ============================================================================
const page4Image = {
  imageUrl: "/2.png",
  alt: "Industry Insights Banner",
};

// ============================================================================
// PAGE 5: Horizontal Scrollable Cards (7-8 cards)
// ============================================================================
const scrollableCardsData = [
  { id: 1, title: "Steel Market", subtitle: "Q1 2026 Analysis", imageUrl: "https://www.crugroup.com/link/82d79974c9744ca09a49e6682eda487a.aspx" },
  { id: 2, title: "Aluminium Outlook", subtitle: "Price Forecast", imageUrl: "https://www.crugroup.com/link/7a9fdc7acb88459d8028656d3983dc60.aspx" },
  { id: 3, title: "Fertilizer Trends", subtitle: "Global Supply", imageUrl: "https://www.crugroup.com/link/8310320a360840c98474036c500ee0d0.aspx" },
  { id: 4, title: "CBAM Update", subtitle: "Carbon Border", imageUrl: "https://www.crugroup.com/link/02e4d37e6bfc435880470035903706f2.aspx" },
];

// ============================================================================
// PAGE 6: Clickable Image to Signup
// ============================================================================
const page6Image = {
  imageUrl: "/3.png",
  alt: "Sign Up for Exclusive Content",
  link: "/register",
};

// ============================================================================
// PAGE 7: Video Section - Using Flowplayer style video
// ============================================================================
const videoData = {
  videoUrl: "https://cdn.flowplayer.com/bbf16079-2dff-4e22-bcde-49b589a3036f/hls/0290e126-d158-48c4-abe4-6594d2a4fcfc/playlist.m3u8",
  posterImage: "https://cdn.flowplayer.com/bbf16079-2dff-4e22-bcde-49b589a3036f/i/v-i-0290e126-d158-48c4-abe4-6594d2a4fcfc-1747817940466.jpg",
  videoTitle: "Industry Insights Video",
  duration: "04:42",
};

// ============================================================================
// PAGE 8: Last Clickable Image to Signup
// ============================================================================
const lastImageData = {
  imageUrl: "/4.png",
  alt: "Join Our Community",
  link: "/register",
};

// ============================================================================
// VIDEO PLAYER COMPONENT (Flowplayer style)
// ============================================================================
function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    video.currentTime = percentage * duration;
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isMuted) {
      video.volume = volume;
      setIsMuted(false);
    } else {
      video.volume = 0;
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    const video = videoRef.current;
    if (!video) return;
    video.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleFullscreen = () => {
    const container = document.getElementById("video-container");
    if (!container) return;
    if (!isFullscreen) {
      container.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 2000);
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div 
      id="video-container"
      className="relative rounded-xl overflow-hidden shadow-xl bg-black group"
      onMouseMove={showControlsTemporarily}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full cursor-pointer"
        poster={videoData.posterImage}
        onClick={togglePlay}
        playsInline
      >
        <source src={videoData.videoUrl} type="application/x-mpegURL" />
        <source src={videoData.videoUrl.replace(".m3u8", ".mp4")} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Play/Pause Overlay Button */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition z-10"
        >
          <FaPlay className="text-white text-3xl ml-1" />
        </button>
      )}

      {/* Controls Bar */}
      <div 
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0"}`}
      >
        {/* Progress Bar */}
        <div 
          className="w-full h-1 bg-gray-600 rounded-full cursor-pointer mb-3"
          onClick={handleSeek}
        >
          <div 
            className="h-full rounded-full relative"
            style={{ width: `${progressPercentage}%`, backgroundColor: "#e8a735" }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#e8a735] opacity-0 group-hover:opacity-100 transition"></div>
          </div>
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Play/Pause */}
            <button onClick={togglePlay} className="text-white hover:text-[#e8a735] transition">
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <FaPlay className="w-5 h-5" />
              )}
            </button>

            {/* Time Display */}
            <span className="text-white text-sm font-mono">
              {formatTime(currentTime)} / {formatTime(duration || parseFloat(videoData.duration.split(":")[0]) * 60 + parseFloat(videoData.duration.split(":")[1]))}
            </span>

            {/* Volume Control */}
            <div className="flex items-center gap-2 group/volume">
              <button onClick={toggleMute} className="text-white hover:text-[#e8a735] transition">
                {isMuted ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3.63 3.63a.996.996 0 0 0 0 1.41L7.29 8.7 7 9H4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71v-4.17l4.18 4.18c-.49.37-1.02.68-1.6.91-.36.15-.58.53-.58.92 0 .72.73 1.18 1.39.91.8-.33 1.55-.77 2.22-1.31l1.34 1.34a.996.996 0 1 0 1.41-1.41L5.05 3.63c-.39-.39-1.02-.39-1.41 0zM19 12c0 .82-.15 1.61-.41 2.34l1.53 1.53c.56-1.17.88-2.48.88-3.87 0-3.83-2.4-7.11-5.78-8.4-.59-.23-1.22.23-1.22.86v.19c0 .38.25.71.61.85 2.44.96 4.21 3.24 4.21 5.83z"/>
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v1.79l2.48 2.48c.01-.08.02-.16.02-.24z"/>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                )}
              </button>
              <div className="w-20 hidden group-hover/volume:block">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-full h-1 rounded-full accent-[#e8a735]"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Fullscreen Button */}
            <button onClick={toggleFullscreen} className="text-white hover:text-[#e8a735] transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleImageClick = (link: string) => {
    router.push(link);
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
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
    <div className="min-h-screen bg-white">

      {/* ===== PAGE 1: Hero Image (Clickable to Signup) ===== */}
      <div
        className="w-full cursor-pointer"
        onClick={() => handleImageClick(heroImage.link)}
      >
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.alt}
          width={1920}
          height={600}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* ===== PAGE 2: Three Cards with Hover Effect ===== */}
      <section className="py-16 bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cardsData.map((card) => (
              <Link
                key={card.id}
                href={card.link}
                className="group bg-[#260936] rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 block"
              >
                <div className="p-6 text-left">
                  <h3 className="text-4xl font-bold text-gray-100 mb-3">{card.title}</h3>
                  <p className="text-gray-300 mt-4 text-sm leading-relaxed">{card.description}</p>
                  <hr className="w-12 h-0.5 mx-auto mt-12 transition-all duration-500 group-hover:w-full" style={{ backgroundColor: 'white' }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: Featured Event (Text Left, Image Right) ===== */}
      <section className="py-16 bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-sm font-semibold uppercase tracking-wide mb-2" style={{ color: 'white' }}>
              {featuredEventData.heading}
            </h2>
            <h3 className="text-3xl md:text-6xl w-3/4 font-bold mb-4" style={{ color: 'white' }}>
              {featuredEventData.title}
            </h3>
            <p className="text-gray-200 text-4xl mb-6">{featuredEventData.date}</p>
            <Link
              href={featuredEventData.ctaLink}
              className="inline-block px-8 py-3 rounded-lg font-semibold text-purple-500 transition hover:opacity-90"
              style={{ backgroundColor: 'white' }}
            >
              {featuredEventData.ctaText} →
            </Link>
          </div>
          <div className="flex-1">
            <Image
              src={featuredEventData.imageUrl}
              alt={featuredEventData.alt}
              width={600}
              height={400}
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: Full Width Image ===== */}
      <div className="w-full bg-[#260936]">
        <Image
          src={page4Image.imageUrl}
          alt={page4Image.alt}
          width={1920}
          height={400}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* ===== PAGE 5: Horizontal Scrollable Cards ===== */}
      <section className="py-16 bg-[#260936]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-left mb-8" style={{ color: 'white' }}>
            Featured Industries
          </h2>
          <div className="relative">
            {/* Left Arrow */}
            {showLeftArrow && (
              <button
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition"
                style={{ color: PRIMARY_COLOR }}
              >
                <FaChevronLeft size={24} />
              </button>
            )}

            {/* Scrollable Container */}
            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {scrollableCardsData.map((card) => (
                <div
                  key={card.id}
                  className="flex-shrink-0 w-72 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
                >
                  <div className="h-48 overflow-hidden">
                    <Image
                      src={card.imageUrl}
                      alt={card.title}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-lg text-gray-800">{card.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{card.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            {showRightArrow && (
              <button
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition"
                style={{ color: PRIMARY_COLOR }}
              >
                <FaChevronRight size={24} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ===== PAGE 6: Clickable Image to Signup ===== */}
      <div
        className="w-full cursor-pointer bg-[#260936]"
        onClick={() => handleImageClick(page6Image.link)}
      >
        <Image
          src={page6Image.imageUrl}
          alt={page6Image.alt}
          width={1920}
          height={400}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* ===== PAGE 7: Video Section - Flowplayer Style ===== */}
      <section className="py-16 bg-[#260936]">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8" style={{ color: 'white' }}>
            Watch Our Latest Insights
          </h2>
          <VideoPlayer />
        </div>
      </section>

      {/* ===== PAGE 8: Last Clickable Image to Signup ===== */}
      <div
        className="w-full cursor-pointer"
        onClick={() => handleImageClick(lastImageData.link)}
      >
        <Image
          src={lastImageData.imageUrl}
          alt={lastImageData.alt}
          width={1920}
          height={400}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>

    </div>
  );
}