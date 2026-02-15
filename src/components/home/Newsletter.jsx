"use client";

import { useEffect, useRef } from "react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import gsap from "gsap";
import Link from "next/link";

export default function DiscountPromo() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".promo-title", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".promo-subtitle", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        delay: 0.25,
        ease: "power3.out",
      });

      gsap.from(".promo-buttons", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        delay: 0.45,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section
      ref={sectionRef}
      className="relative my-12 md:my-20 mx-4 md:mx-auto max-w-7xl overflow-hidden rounded-2xl shadow-2xl border border-gray-800/20"
    >
      {/* Background gradient with subtle pink glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(236,72,153,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(244,63,94,0.09),transparent_60%)]" />
      </div>

      {/* Content – wider layout with better padding */}
      <div className="relative py-12 md:py-16 px-6 md:px-12 lg:px-16 xl:px-20 text-center z-10">
        <h2 className="promo-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 md:mb-6 bg-gradient-to-r from-pink-400 via-pink-500 to-rose-400 bg-clip-text text-transparent leading-tight">
          Unlock 15% Off Your First Order!
        </h2>

        <p className="promo-subtitle text-gray-300 text-base md:text-lg lg:text-xl mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">
          Sign in or create your account now — instant discount + exclusive deals await.
        </p>

        <div className="promo-buttons flex flex-col sm:flex-row gap-5 sm:gap-8 justify-center items-center">
          <Link href="#" className="w-full sm:w-auto min-w-[220px]">
            <Button
              variant="primary"
              size="lg"
              className={`
                w-full px-10 py-4 text-lg font-semibold shadow-lg shadow-black/30
                hover:shadow-xl hover:shadow-pink-500/40 hover:scale-105
                transition-all duration-300
              `}
            >
              Create Free Account
            </Button>
          </Link>

          <Link href="#" className="w-full sm:w-auto min-w-[220px]">
            <Button
              variant="outline"
              size="lg"
              className={`
                w-full px-10 py-4 text-lg font-semibold border-pink-500/60 text-pink-400
                hover:bg-pink-500/10 hover:border-pink-500 hover:text-pink-300
                hover:scale-105 transition-all duration-300
              `}
            >
              Login & Claim Discount
            </Button>
          </Link>
        </div>

        <p className="mt-8 text-sm md:text-base text-gray-500">
          No credit card required • Instant access • Cancel anytime
        </p>
      </div>
    </Section>
  );
}