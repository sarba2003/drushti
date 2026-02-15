"use client";

import { Lock, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const cardTypes = [
  {
    id: "standard",
    title: "Standard Visiting Card",
    description: "Classic professional look",
    locked: false,
    aspectRatio: "aspect-[1.58/1]", // Standard credit card ratio
    color: "bg-white",
    border: "border-gray-200"
  },
  {
    id: "rounded",
    title: "Rounded Visiting Card",
    description: "Softened edges for a modern feel",
    locked: true,
    aspectRatio: "aspect-[1.58/1]",
    color: "bg-white",
    border: "border-gray-200",
    style: { borderRadius: "1.5rem" }
  },
  {
    id: "oval",
    title: "Oval Visiting Card",
    description: "Unique oval shape to stand out",
    locked: true,
    aspectRatio: "aspect-[1.58/1]",
    color: "bg-white",
    border: "border-gray-200",
    style: { borderRadius: "50%" }
  },
  {
    id: "shiny",
    title: "Shiny Visiting Card",
    description: "Premium glossy finish",
    locked: true,
    aspectRatio: "aspect-[1.58/1]",
    color: "bg-gradient-to-tr from-gray-100 to-white",
    border: "border-gray-200",
    style: {}
  },
  {
    id: "rounded-corner",
    title: "Rounded Corner",
    description: "Subtle rounded corners",
    locked: true,
    aspectRatio: "aspect-[1.58/1]",
    color: "bg-white",
    border: "border-gray-200",
    style: { borderRadius: "0.5rem" }
  }
];

export default function CardSelection({ onSelect }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cardTypes.map((card, index) => (
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: index * 0.1 }}
           key={card.id}
           onClick={() => !card.locked && onSelect(card.id)}
           className={cn(
             "group relative flex flex-col p-6 rounded-2xl border-2 transition-all duration-300",
             card.locked 
               ? "border-gray-100 bg-gray-50 opacity-80 cursor-not-allowed" 
               : "border-gray-200 bg-white hover:border-blue-500 hover:shadow-xl cursor-pointer"
           )}
        >
          {/* Lock Overlay */}
          {card.locked && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-gray-50/50 backdrop-blur-[1px] rounded-2xl">
              <div className="bg-white/80 p-3 rounded-full shadow-sm">
                <Lock className="w-6 h-6 text-gray-400" />
              </div>
            </div>
          )}

          {/* Visual Preview */}
          <div className="relative w-full h-40 mb-6 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
             <div 
               className={cn(
                 "w-32 h-20 shadow-md transform transition-transform duration-300 group-hover:scale-105", 
                 card.color,
                 card.border,
                 "border"
               )} 
               style={card.style}
             >
                <div className="w-full h-full p-2 flex flex-col justify-between opacity-40">
                   <div className="w-8 h-1 bg-current rounded-full" />
                   <div className="space-y-1">
                      <div className="w-16 h-1 bg-current rounded-full" />
                      <div className="w-12 h-0.5 bg-current rounded-full" />
                   </div>
                </div>
             </div>
          </div>

          <div className="space-y-1">
            <h3 className={cn("font-bold text-lg", card.locked ? "text-gray-500" : "text-gray-900")}>
              {card.title}
            </h3>
            <p className="text-sm text-gray-500">{card.description}</p>
          </div>

          {!card.locked && (
             <div className="absolute top-4 right-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="bg-blue-50 p-1.5 rounded-full">
                 <Check className="w-4 h-4" />
               </div>
             </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
