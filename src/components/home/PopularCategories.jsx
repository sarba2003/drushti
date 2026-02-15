"use client";

import Section from "@/components/ui/Section";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";   // ← correct import
import { useRef } from "react";

const categories = [
  {
    id: 1,
    name: "Visiting Cards",
    desc: "Make a great first impression",
   image: "/visiting-card.jpg",
    href: "/visiting-cards",
    functional: true,
  },
  {
    id: 2,
    name: "T-Shirts",
    desc: "Custom apparel for your team",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
    href: "#",
    functional: false,
  },
  {
    id: 3,
    name: "Mugs",
    desc: "Sip in style with custom mugs",
    image: "/mugs.jpg",
    href: "#",
    functional: false,
  },
  {
    id: 4,
    name: "Incense Sticks",
    desc: "Aromatic branding solutions",
    image: "/stick.jpg",
    href: "#",
    functional: false,
  },
  {
    id: 5,
    name: "Stickers",
    desc: "Stick your brand everywhere",
    image: "/sticker.jpg",
    href: "#",
    functional: false,
  },
  {
    id: 6,
    name: "Polo",
    desc: "Custom apparel for your team",
    image: "/polo.jpg",
    href: "#",
    functional: false,
  },
];

export default function PopularCategories() {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(".category-card", {
      opacity: 0,
      y: 60,
      stagger: 0.12,
      duration: 0.9,
      ease: "power3.out",
      delay: 0.3,
    });
  }, { scope: containerRef });

  return (
    <Section className="bg-white py-16 md:py-20">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
          Popular Categories
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Whatever your business needs, we've got you covered with premium quality printing.
        </p>
      </div>

      <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {categories.map((cat, index) => (
          <Link
            key={cat.id}
            href={cat.href}
            className={`block group category-card ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
            onClick={(e) => !cat.functional && e.preventDefault()}
          >
            <motion.div
              whileHover={{
                y: -12,
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative overflow-hidden rounded-3xl h-full bg-white shadow-xl group-hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Image wrapper */}
              <div className={`relative overflow-hidden ${index === 0 ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3]"}`}>
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${cat.image})` }}
                  initial={{ scale: 1.05 }}
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
                <h3 className={`font-extrabold mb-2 tracking-tight ${index === 0 ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}>
                  {cat.name}
                </h3>
                <p className="text-white/90 text-base md:text-lg mb-5 line-clamp-2">
                  {cat.desc}
                </p>

                <div className="flex items-center gap-3 font-semibold text-base md:text-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400">
                  {cat.functional ? (
                    <>
                      Customize Now
                      <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </>
                  ) : (
                    <>
                      <Lock size={18} className="text-white/90" />
                      Coming Soon
                    </>
                  )}
                </div>
              </div>

              {/* Lock badge for non-functional categories */}
              {!cat.functional && (
                <div className="absolute top-5 right-5 bg-black/40 backdrop-blur-md p-3 rounded-full border border-white/20 shadow-lg">
                  <Lock size={24} className="text-white" />
                </div>
              )}
            </motion.div>
          </Link>
        ))}
      </div>
    </Section>
  );
}