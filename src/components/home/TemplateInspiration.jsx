"use client";

import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const designs = [
  "https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1626785774573-4b799314346d?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1558655146-d09347e0b7a9?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400",
];

export default function TemplateInspiration() {
  return (
    <Section className="bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Design Inspiration</h2>
          <p className="text-gray-600 max-w-xl">
            Get inspired by what others are creating.
          </p>
        </div>
        <Button variant="outline" className="border-gray-200 text-gray-700 hover:border-pink-600 hover:text-pink-600">Browse All Designs</Button>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {designs.map((src, index) => (
          <div key={index} className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer">
            <img 
              src={src} 
              alt={`Inspiration ${index + 1}`} 
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Button size="sm" variant="primary">Use This Design</Button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
