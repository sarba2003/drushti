"use client";

import Section from "@/components/ui/Section";
import { PenTool, Layers, Truck } from "lucide-react";

const steps = [
  {
    icon: PenTool,
    title: "1. Choose Template",
    desc: "Browse hundreds of designs or upload your own.",
  },
  {
    icon: Layers,
    title: "2. Customize Design",
    desc: "Add your details, logo, and colors in minutes.",
  },
  {
    icon: Truck,
    title: "3. Place Order",
    desc: "We print and deliver to your doorstep fast.",
  },
];

export default function HowItWorks() {
  return (
    <Section className="bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">How It Works</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {/* Connecting Line (Desktop only) */}
        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10" />

        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-pink-50 flex items-center justify-center mb-6 shadow-sm border border-pink-100">
                <Icon className="w-10 h-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-600 max-w-xs">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
