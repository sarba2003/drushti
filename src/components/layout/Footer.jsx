"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for columns
      gsap.from(".footer-column", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });

      // Hover interactions for social icons
      gsap.utils.toArray(".social-icon").forEach((icon) => {
        const tl = gsap.timeline({ paused: true });
        tl.to(icon, { y: -6, scale: 1.2, duration: 0.3, ease: "power2.out" });
        tl.to(icon, { color: "#ec4899", duration: 0.2 }, "<"); // pink-600

        icon.addEventListener("mouseenter", () => tl.play());
        icon.addEventListener("mouseleave", () => tl.reverse());
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-gray-50 pt-16 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* 1. Logo + About + Social */}
          <div className="footer-column">
            <div className="mb-6">
              {/* Logo placeholder – replace src with your actual logo */}
              <img
                src="/Drusti_Logo-removebg-preview.png" // ← Put your logo path here
                alt="Drushti Logo"
                className="h-28 w-50"
              />
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Premium custom printing for visiting cards, stickers, mugs & more. Quality that helps your brand shine.
            </p>
            <div className="flex gap-5">
              <a href="#" className="social-icon text-gray-500 hover:text-pink-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-icon text-gray-500 hover:text-sky-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-icon text-gray-500 hover:text-pink-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-icon text-gray-500 hover:text-blue-700 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="footer-column">
            <h4 className="font-semibold text-gray-800 mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link href="/visiting-cards" className="hover:text-pink-600 transition-colors">
                  Visiting Cards
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-pink-600 transition-colors">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-pink-600 transition-colors">
                  Mugs & Bottles
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-pink-600 transition-colors">
                  Stickers & Labels
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-pink-600 transition-colors">
                  Business Stationery
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Contact / Address */}
          <div className="footer-column">
            <h4 className="font-semibold text-gray-800 mb-5">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                <div>
                  Drushti Business Solutions Pvt Ltd<br />
                  4th floor, Plot No.J/C-2, Jagamara,<br />
                  Bhubaneswar - 751030,<br />
                  Odisha, India
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-pink-600" />
                <a href="tel:+918339006013" className="hover:text-pink-600 transition-colors">
                  +91 83390 06013
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-pink-600" />
                <a href="mailto:letstalk@drushtigroups.in" className="hover:text-pink-600 transition-colors">
                  letstalk@drushtigroups.in
                </a>
              </li>
            </ul>

            {/* Google Maps Button */}
            <a
              href="https://maps.google.com/?q=Drushti+Business+Solutions+Pvt+Ltd+Bhubaneswar+Odisha"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-pink-600 text-white text-sm font-medium rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 group"
            >
              <MapPin size={16} className="group-hover:rotate-12 transition-transform" />
              View on Google Maps
            </a>
          </div>

          {/* 4. Newsletter Teaser (minimal) */}
          <div className="footer-column">
            <h4 className="font-semibold text-gray-800 mb-5">Stay Updated</h4>
            <p className="text-sm text-gray-600 mb-4">
              Get exclusive offers & new product alerts.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
                required
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-900 transition-colors hover:scale-105 active:scale-95"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="border-gray-200 mb-8" />

        <div className="text-center md:text-right text-sm text-gray-500">
          © {new Date().getFullYear()} Drushti Business Solutions Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}