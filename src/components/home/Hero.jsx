"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    id: 1,
    title: "Make a Lasting Impression",
    subtitle: "Premium Visiting Cards starting at just ₹150",
    cta: "Design Your Card",
    link: "/visiting-cards",
    bg: "bg-pink-50",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
    accent: "text-pink-600",
  },
  {
    id: 2,
    title: "Brand Your Business",
    subtitle: "Custom T-Shirts, Mugs & More for your team",
    cta: "Explore Products",
    link: "#",
    bg: "bg-purple-50",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
    accent: "text-purple-600",
  },
  {
    id: 3,
    title: "Professional Marketing",
    subtitle: "Stand out with Flyers, Brochures & Stickers",
    cta: "Start Creating",
    link: "#",
    bg: "bg-rose-50",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
    accent: "text-rose-600",
  },
];

function HeroSlide({ slide, isActive }) {
  // 3D Parallax Effect for the Visual Element
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 400, damping: 40 });
  const mouseY = useSpring(y, { stiffness: 400, damping: 40 });

  function handleMouseMove(e) {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xPct = clientX / innerWidth - 0.5;
    const yPct = clientY / innerHeight - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  // Floating animation elements
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  return (
    <div 
      className={`absolute inset-0 w-full h-full flex items-center overflow-hidden ${slide.bg}`}
      onMouseMove={handleMouseMove}
    >
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={isActive ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="relative w-full h-full"
        >
          <Image
            src={slide.image}
            alt="Background"
            fill
            className="object-cover opacity-20 mix-blend-multiply"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full">
        {/* Text Content */}
        <div className="pt-20 md:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span className={`inline-block py-1 px-3 rounded-full bg-white border shadow-sm text-sm font-bold mb-6 tracking-wide ${slide.accent}`}>
              PREMIUM QUALITY PRINTING
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gray-900 leading-[1.1]">
              {slide.title.split(" ").map((word, i) => (
                <span key={i} className="inline-block mr-3">
                  {word}
                </span>
              ))}
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="flex gap-4">
              <Link href={slide.link}>
                <Button size="lg" className="shadow-xl shadow-pink-200/50 hover:shadow-pink-200/80 transition-shadow">
                  {slide.cta}
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white/50 backdrop-blur-sm">
                View Samples
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Interactive 3D Visual – three cards using the SAME slide.image */}
        <div className="hidden md:block relative perspective-[1200px]">
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.8, z: -100 }}
            animate={isActive ? { opacity: 1, scale: 1, z: 0 } : { opacity: 0, scale: 0.8, z: -100 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative w-[580px] h-[460px] mx-auto"
          >
            {/* Decorative glow blobs – tinted with slide color */}
            <div className={`absolute top-8 -left-12 w-40 h-40 rounded-full blur-3xl opacity-50 ${slide.bg.replace('bg-', 'bg-')}-400`} />
            <div className={`absolute bottom-12 -right-16 w-48 h-48 rounded-full blur-3xl opacity-50 ${slide.bg.replace('bg-', 'bg-')}-600`} />

            {/* Three stacked cards with the same background image */}
            <div className="relative w-full h-full">

              {/* Card 1 - Frontmost */}
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] aspect-[1.58] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 z-30"
              >
                <Image
                  src={slide.image}
                  alt="Preview - main"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-black/10 pointer-events-none" />
              </motion.div>

              {/* Card 2 - Middle, offset */}
              <motion.div
                animate={{ y: [0, -18, 0], rotate: [4, 7, 4], x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 6.2, ease: "easeInOut", delay: 0.4 }}
                className="absolute top-1/2 left-1/2 -translate-x-[38%] -translate-y-[52%] w-[360px] aspect-[1.58] bg-gray-50 rounded-2xl shadow-xl overflow-hidden border border-gray-200 z-20 opacity-92"
              >
                <Image
                  src={slide.image}
                  alt="Preview - middle"
                  fill
                  className="object-cover opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800/10 to-transparent pointer-events-none" />
              </motion.div>

              {/* Card 3 - Backmost, more offset */}
              <motion.div
                animate={{ y: [0, -24, 0], rotate: [-6, -3, -6], x: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.8 }}
                className="absolute top-1/2 left-1/2 -translate-x-[62%] -translate-y-[58%] w-[360px] aspect-[1.58] bg-gray-100 rounded-2xl shadow-lg overflow-hidden border border-gray-300 z-10 opacity-85"
              >
                <Image
                  src={slide.image}
                  alt="Preview - back"
                  fill
                  className="object-cover brightness-95"
                />
                {/* Optional subtle pattern overlay for depth */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')] opacity-30 mix-blend-multiply pointer-events-none" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // 6s per slide
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] overflow-hidden bg-white">
      <AnimatePresence mode="wait">
        <HeroSlide key={currentSlide} slide={slides[currentSlide]} isActive={true} />
      </AnimatePresence>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
              currentSlide === index ? "bg-black w-12" : "bg-gray-300 w-4 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
