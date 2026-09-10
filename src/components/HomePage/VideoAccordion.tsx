"use client";

import React, { useState, useRef, useCallback } from "react";
import { Play, Volume2, VolumeX, Pause, ChevronLeft, ChevronRight } from "lucide-react";

// Import Swiper React components and modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export interface VideoAccordionCard {
  id: number | string;
  title: string;
  video: string;
  poster?: string;
  desc?: string;
}

export interface VideoAccordionProps {
  cards?: VideoAccordionCard[];
  pexelsApiKey?: string;
  query?: string;
  perPage?: number;
  loadingText?: string;
  className?: string;
  onActiveChange?: (cardId: VideoAccordionCard["id"] | null) => void;
}

const DEFAULT_CARDS: VideoAccordionCard[] = [
  {
    id: "review-1",
    title: "Sarah Jenkins (CEO, TechHive)",
    video: "https://videos.pexels.com/video-files/9032400/9032400-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-2",
    title: "Alex Rivera (Product Owner, FlowState)",
    video: "https://videos.pexels.com/video-files/6774220/6774220-hd_1920_1080_30fps.mp4",
    poster: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-3",
    title: "Elena Rostova (CTO, Nexus Labs)",
    video: "https://videos.pexels.com/video-files/8135877/8135877-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-4",
    title: "Marcus Chen (Founder, Zenith Agency)",
    video: "https://videos.pexels.com/video-files/5377684/5377684-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-5",
    title: "David Kim (Lead Designer, Horizon)",
    video: "https://videos.pexels.com/video-files/4811865/4811865-hd_1920_1080_30fps.mp4",
    poster: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-6",
    title: "Sophia Martinez (VP Engineering, CloudScale)",
    video: "https://videos.pexels.com/video-files/7592608/7592608-uhd_1440_2496_30fps.mp4",
    poster: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-7",
    title: "Liam Vance (Founder, Stride AI)",
    video: "https://videos.pexels.com/video-files/856030/856030-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-8",
    title: "Chloe Bennett (Product Manager, Elevate)",
    video: "https://res.cloudinary.com/demo/video/upload/w_1200,q_auto/v1/elephants.mp4",
    poster: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-9",
    title: "James Wilson (Head of Product, Apex)",
    video: "https://videos.pexels.com/video-files/9032400/9032400-hd_1920_1080_25fps.mp4",
    poster: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: "review-10",
    title: "Anna Schmidt (Founder, Veloce Studio)",
    video: "https://videos.pexels.com/video-files/6774220/6774220-hd_1920_1080_30fps.mp4",
    poster: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

/* ── Lightweight, High-Performance Video Card ── */
interface VideoCardProps {
  card: VideoAccordionCard;
  isPlaying: boolean;
  isMuted: boolean;
  onPlay: () => void;
  onPause: () => void;
  onToggleMute: () => void;
}

const VideoCard = ({
  card,
  isPlaying,
  isMuted,
  onPlay,
  onPause,
  onToggleMute,
}: VideoCardProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStartedPlaying, setHasStartedPlaying] = useState(false);

  // When card enters playing state, ensure video plays smoothly
  React.useEffect(() => {
    if (isPlaying) {
      setHasStartedPlaying(true);
      if (videoRef.current) {
        videoRef.current.muted = isMuted;
        videoRef.current.play().catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => {});
          }
        });
      }
    } else {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, isMuted]);

  const handleCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  const handleMuteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleMute();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  return (
    <div
      onMouseEnter={onPlay}
      onMouseLeave={onPause}
      onClick={handleCardClick}
      className="flex flex-col gap-3 group/card select-none cursor-pointer w-full"
    >
      {/* Video Box */}
      <div
        className={`relative h-[480px] sm:h-[500px] 2xl:h-[560px] w-full rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#0c0c17] transition-all duration-300 border-2 ${
          isPlaying
            ? "border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.35)] ring-1 ring-purple-400/50"
            : "border-purple-500/25 group-hover/card:border-purple-400/70"
        }`}
      >
        {/* Audio Toggle Button - Only shown when playing or hovered */}
        {isPlaying && (
          <button
            onClick={handleMuteClick}
            className="absolute top-3.5 right-3.5 z-30 p-2.5 rounded-full bg-black/70 border border-white/20 text-white hover:bg-purple-600/70 transition-colors cursor-pointer"
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-gray-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-purple-300" />
            )}
          </button>
        )}

        {/* Poster Image (Visible when video hasn't loaded/played) */}
        {card.poster && (!isPlaying || !hasStartedPlaying) && (
          <img
            src={card.poster}
            alt={card.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
          />
        )}

        {/* On-Demand Lazy Video Player */}
        {hasStartedPlaying && (
          <video
            ref={videoRef}
            src={card.video}
            loop={false}
            onEnded={() => onPause()}
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 pointer-events-none ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Dark Gradient Overlay for bottom text readability (No top shadow) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        {/* Center Play/Pause Indicator Button */}
        <div
          className={`absolute inset-0 flex items-center justify-center z-10 pointer-events-none transition-all duration-300 ${
            isPlaying ? "opacity-0 scale-75" : "opacity-100 scale-100"
          }`}
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/60 border-2 border-purple-400/80 flex items-center justify-center text-white shadow-xl group-hover/card:scale-110 group-hover/card:border-purple-300 transition-transform">
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white translate-x-[2px]" />
          </div>
        </div>

        {/* Active Playing Badge */}
        {isPlaying && (
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-purple-500/40 text-[11px] font-medium text-purple-300">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span>Playing</span>
          </div>
        )}
      </div>

      {/* Title & Role Info Below Video Box */}
      <div className="flex flex-col items-start px-1.5 text-left">
        <h3 className="text-sm sm:text-base font-bold text-white font-space-grotesk tracking-tight truncate w-full group-hover/card:text-purple-300 transition-colors">
          {card.title}
        </h3>
        <p className="text-[11px] text-purple-300/80 font-sans tracking-wide mt-0.5">
          Verified Client Review
        </p>
      </div>
    </div>
  );
};

export function VideoAccordion({
  cards = DEFAULT_CARDS,
  className = "",
}: VideoAccordionProps) {
  const displayList = cards && cards.length >= 4 ? cards : DEFAULT_CARDS;
  const swiperRef = useRef<any>(null);
  const [activePlayingId, setActivePlayingId] = useState<string | number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Stop slide autoplay whenever a video is playing OR when user hovers
  React.useEffect(() => {
    if (!swiperRef.current || !swiperRef.current.autoplay) return;
    if (activePlayingId !== null || isHovered) {
      swiperRef.current.autoplay.stop();
    } else {
      swiperRef.current.autoplay.start();
    }
  }, [activePlayingId, isHovered]);

  const handlePlayCard = useCallback((id: string | number) => {
    setActivePlayingId(id);
    if (swiperRef.current?.autoplay) {
      swiperRef.current.autoplay.stop();
    }
  }, []);

  const handlePauseCard = useCallback(() => {
    setActivePlayingId(null);
    if (swiperRef.current?.autoplay && !isHovered) {
      swiperRef.current.autoplay.start();
    }
  }, [isHovered]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  // When user swipes, immediately pause playing video for zero-lag 60fps sliding
  const handleSlideOrTouch = useCallback(() => {
    if (activePlayingId !== null) {
      setActivePlayingId(null);
    }
  }, [activePlayingId]);

  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true);
        if (swiperRef.current?.autoplay) {
          swiperRef.current.autoplay.stop();
        }
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (activePlayingId === null && swiperRef.current?.autoplay) {
          swiperRef.current.autoplay.start();
        }
      }}
      className={`relative w-full max-w-full mx-auto flex flex-col gap-4 select-none ${className}`}
    >
      {/* Subtle ambient background glow (desktop only for max mobile FPS) */}
      <div className="hidden md:block absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[300px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="hidden md:block absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[300px] bg-violet-600/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Header Info & Navigation Controls */}
      <div className="flex items-center justify-between px-2 sm:px-4 text-xs font-space-grotesk">
        <div className="flex items-center gap-2 text-purple-300/80">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          <span>✦ {displayList.length} Verified Video Reviews</span>
        </div>

        {/* Swiper Arrow Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              handlePauseCard();
              swiperRef.current?.slidePrev();
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 hover:bg-purple-600/30 border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              handlePauseCard();
              swiperRef.current?.slideNext();
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 hover:bg-purple-600/30 border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            aria-label="Next review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* High-Performance Mobile-Optimized Swiper Carousel */}
      <div className="w-full relative px-0 overflow-hidden py-2">
        <Swiper
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          onTouchStart={() => {
            handleSlideOrTouch();
            if (swiperRef.current?.autoplay) {
              swiperRef.current.autoplay.stop();
            }
          }}
          onTouchEnd={() => {
            if (activePlayingId === null && !isHovered && swiperRef.current?.autoplay) {
              setTimeout(() => {
                if (activePlayingId === null && !isHovered) {
                  swiperRef.current?.autoplay?.start();
                }
              }, 1500);
            }
          }}
          onSlideChange={handleSlideOrTouch}
          modules={[Autoplay, Navigation]}
          loop={true}
          speed={450}
          grabCursor={true}
          resistance={true}
          resistanceRatio={0.85}
          touchRatio={1.1}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1.18,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 1.35,
              spaceBetween: 14,
            },
            640: {
              slidesPerView: 2.1,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2.4,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 3.1,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 3.7,
              spaceBetween: 22,
            },
            1536: {
              slidesPerView: 4.5,
              spaceBetween: 24,
            },
            1920: {
              slidesPerView: 5.2,
              spaceBetween: 24,
            },
          }}
          className="w-full !overflow-visible"
        >
          {displayList.map((card) => (
            <SwiperSlide key={card.id} className="!h-auto">
              <VideoCard
                card={card}
                isPlaying={activePlayingId === card.id}
                isMuted={isMuted}
                onPlay={() => handlePlayCard(card.id)}
                onPause={handlePauseCard}
                onToggleMute={handleToggleMute}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

