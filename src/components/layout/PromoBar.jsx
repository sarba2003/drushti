"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function PromoBar() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-black text-white text-sm py-2 px-4 relative z-50"
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex-1 text-center font-medium">
              <span className="mr-2">🎉</span>
              Flat 20% OFF on Business Cards - Limited Time Offer!
              <a href="#" className="ml-2 underline hover:text-gray-300 transition-colors">
                Shop Now
              </a>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
