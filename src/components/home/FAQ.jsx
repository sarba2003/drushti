"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Standard delivery is 5-7 business days. Express shipping (2-3 days) is available at checkout.",
  },
  {
    q: "Can I upload my own design?",
    a: "Yes! You can upload your own artwork in PDF, PNG, or JPG format. We also offer a free online design tool.",
  },
  {
    q: "Do you offer bulk discounts?",
    a: "Absolutely. The more you print, the more you save. Check our pricing table for bulk order rates.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 100% satisfaction guarantee. If you're not happy with your order, we'll reprint it or refund you completely.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section className=" w-full rounded-lg px-4 py-10 md:px-0">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-primary">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4 w-full">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm w-full"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center p-6 text-left font-semibold hover:bg-pink-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg text-gray-800">{faq.q}</span>
                  {isOpen ? (
                    <Minus className="text-pink-600 shrink-0" />
                  ) : (
                    <Plus className="text-gray-400 shrink-0" />
                  )}
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-gray-600 border-t border-gray-100">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
