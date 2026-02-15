"use client";

import { useEffect, useRef } from "react";
import Section from "@/components/ui/Section";
import { ShieldCheck, Truck, Clock, DollarSign, Award } from "lucide-react";
import { gsap } from "gsap";

const features = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    desc: "Thick, durable card stock that feels professional.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Get your order delivered in as fast as 3 days.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    desc: "Bulk discounts available for growing businesses.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "Our design experts are here to help anytime.",
  },
  {
    icon: Award,
    title: "Satisfaction Guarantee",
    desc: "Reprint or refund if you're not 100% happy.",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);
  const bgImageRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.from(".feature-item", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from("h2", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
      });

      gsap.from(".intro-text", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!imageContainerRef.current) return;

    const container = imageContainerRef.current;
    const bg = bgImageRef.current;
    const glow = glowRef.current;

    let rect;
    let tiltX = 0;
    let tiltY = 0;

    const onMouseMove = (e) => {
      if (!rect) rect = container.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Normalize -1 to 1
      const nx = (x / rect.width) * 2 - 1;
      const ny = (y / rect.height) * 2 - 1;

      // Invert y for natural tilt
      tiltX = ny * -12; // max ~12deg
      tiltY = nx * 15;

      // Gentle parallax on background
      const parallaxX = nx * -20;
      const parallaxY = ny * -15;

      gsap.to(bg, {
        x: parallaxX,
        y: parallaxY,
        duration: 1.2,
        ease: "power2.out",
      });

      // Glow follower
      if (glow) {
        gsap.to(glow, {
          x: x - 150,
          y: y - 150,
          opacity: 0.35,
          duration: 0.8,
          ease: "power2.out",
        });
      }
    };

    const onMouseEnter = () => {
      gsap.to(container, { scale: 1.03, duration: 0.6, ease: "power2.out" });
      if (glow) gsap.to(glow, { opacity: 0.4, duration: 0.5 });
    };

    const onMouseLeave = () => {
      gsap.to(container, {
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out",
      });
      gsap.to(bg, { x: 0, y: 0, duration: 1.4, ease: "power3.out" });
      if (glow) gsap.to(glow, { opacity: 0, duration: 0.6 });
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseenter", onMouseEnter);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseenter", onMouseEnter);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <Section ref={sectionRef} className="bg-gray-50 text-gray-900 py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
        {/* Left - Text */}
        <div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-pink-400 bg-clip-text text-transparent">
            Why Choose Us?
          </h2>
          <p className="intro-text text-gray-600 text-lg md:text-xl mb-10 leading-relaxed">
            We combine cutting-edge printing technology with premium materials to deliver products that make your brand stand out.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="feature-item group flex gap-5 items-start"
                >
                  <div className="bg-pink-100/80 p-4 rounded-xl transition-all duration-300 group-hover:bg-pink-200/90 group-hover:scale-110 group-hover:shadow-md">
                    <Icon className="w-7 h-7 text-pink-600" strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800 mb-2 group-hover:text-pink-700 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right - Image with effects */}
        <div
          ref={imageContainerRef}
          className="relative h-[420px] md:h-[520px] lg:h-[580px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200/60 group perspective-[1200px]"
        >
          {/* Background Image with parallax */}
          <div
            ref={bgImageRef}
            className="absolute inset-0 bg-cover bg-center scale-110 transition-transform duration-1000"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1600')",
            }}
          />

          {/* Light pink gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-pink-500/10 opacity-70 group-hover:opacity-50 transition-opacity duration-700" />

          {/* Mouse-follow glow */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r from-pink-400/30 via-pink-300/20 to-transparent blur-3xl opacity-0 z-10"
          />

          {/* Subtle shine / reflection layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        </div>
      </div>
    </Section>
  );
}