"use client";

import { useEffect, useRef } from "react";
import Section from "@/components/ui/Section";
import { Star } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";

const testimonials = [
  {
    id: 1,
    name: "Priyanka Behera",
    role: "Marketing Head, Bhubaneswar",
    content: "The business cards looked incredibly premium — smooth matte finish and sturdy paper felt very professional.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 2,
    name: "Siddharth Das",
    role: "Startup Founder, Cuttack",
    content: "Very quick delivery and the design platform is extremely simple to use. Ideal choice for growing startups!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 3,
    name: "Ananya Mohanty",
    role: "Freelance Graphic Designer",
    content: "Huge range of templates available. It genuinely feels like having a skilled designer ready anytime.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 4,
    name: "Debasis Panda",
    role: "Event Organizer, Puri",
    content: "Ordered elegant invitation cards for my function. Everyone appreciated the print clarity and finish.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 5,
    name: "Riya Sahoo",
    role: "Boutique Owner, Rourkela",
    content: "Custom tags and branded stickers came out fantastic. Excellent quality at a very fair price.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 6,
    name: "Abhishek Rout",
    role: "Corporate Employee, Bhubaneswar",
    content: "Ordered bulk cards with spot UV finish — looks refined and classy. Definitely placing another order.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: 7,
    name: "Sweta Mishra",
    role: "Wedding Planner, Berhampur",
    content: "The wedding invites and menu cards were printed beautifully. My clients were truly impressed!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?auto=format&fit=crop&q=80&w=150",
  },
];


export default function Testimonials() {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2; // duplicated content
    const duration = 50; // seconds for full loop — feel free to adjust (higher = slower)

    // Create the looping animation
    animationRef.current = gsap.to(track, {
      x: -totalWidth,
      duration: duration,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x) => {
          const val = parseFloat(x) % totalWidth;
          return `${val}px`;
        },
      },
    });

    // Pause on hover (mouseenter)
    const handleMouseEnter = () => {
      if (animationRef.current) animationRef.current.pause();
    };

    // Resume on leave (mouseleave)
    const handleMouseLeave = () => {
      if (animationRef.current) animationRef.current.play();
    };

    const container = containerRef.current;
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    // Entrance animation for cards
    gsap.from(".testimonial-card", {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
      },
    });

    return () => {
      // Cleanup
      if (animationRef.current) animationRef.current.kill();
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <Section className="bg-pink-50/70 py-20 md:py-28 overflow-hidden rounded-lg">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 text-lg md:text-xl">
          Trusted by businesses and creatives across Odisha and beyond
        </p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full overflow-hidden cursor-default"
      >
        <div 
          ref={trackRef}
          className="flex gap-6 md:gap-8 w-max will-change-transform"
        >
          {/* Duplicate set for seamless loop */}
          {[...testimonials, ...testimonials].map((t, index) => (
            <div
              key={`${t.id}-${index}`}
              className="testimonial-card w-[340px] sm:w-[380px] flex-shrink-0"
            >
              <div className="group relative bg-white rounded-2xl p-7 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-pink-100/60">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="flex gap-1 mb-5 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < Math.floor(t.rating) ? "currentColor" : "none"}
                      className={i >= Math.floor(t.rating) ? "text-gray-300" : ""}
                    />
                  ))}
                  {t.rating % 1 !== 0 && (
                    <Star
                      size={18}
                      fill="currentColor"
                      className="text-yellow-400"
                      style={{ clipPath: "inset(0 50% 0 0)" }}
                    />
                  )}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed text-[15px] italic">
                  "{t.content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative ring-2 ring-pink-200/70 flex-shrink-0">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-base">{t.name}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fade gradients on sides for better look */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-pink-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-pink-50 to-transparent" />
      </div>
    </Section>
  );
}