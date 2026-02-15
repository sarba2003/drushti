"use client";

import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { Star } from "lucide-react";
import Image from "next/image";

const cards = [
  {
    id: 1,
    name: "Modern Minimalist",
    price: "₹150",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    name: "Premium Gold Fold",
    price: "₹350",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559131397-f94da358f7ca?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 3,
    name: "Creative Vertical",
    price: "₹200",
    rating: 4.7,
    image: "/creative-vertical.jpg",
  },
  {
    id: 4,
    name: "Bold Business",
    price: "₹180",
    rating: 4.6,
    image: "/bold_business.jpg",
  },
];

export default function FeaturedCards() {
  return (
    <Section className="bg-pink-50 rounded-lg">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Templates</h2>
          <p className="text-gray-600 max-w-xl">
            Choose from our professionally designed templates or start from scratch.
          </p>
        </div>
        <Button variant="outline" className="border-pink-200 text-pink-700 hover:border-pink-600 hover:bg-pink-50">View All Designs</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="aspect-[1.58] overflow-hidden bg-gray-200 relative">
               <div 
                 className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                 style={{ backgroundImage: `url(${card.image})` }}
               />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{card.name}</h3>
                <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded">
                  {card.price}
                </span>
              </div>
              <div className="flex items-center text-yellow-500 mb-4">
                <Star size={14} fill="currentColor" />
                <span className="text-gray-600 text-sm ml-1">{card.rating} (1.2k)</span>
              </div>
              <Button size="sm" className="w-full">
                Customize Now
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
