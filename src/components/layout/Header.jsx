"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  ChevronDown,
  Lock,
  ChevronRight 
} from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/", featured: true },
];

const categories = [
  { name: "Visiting Cards", href: "/visiting-cards", featured: true },
  { name: "T-Shirts", href: "#", featured: false },
  { name: "Mugs", href: "#", featured: false },
  { name: "Incense Sticks", href: "#", featured: false },
  { name: "Stickers", href: "#", featured: false },
];

const dummySuggestions = [
  // Business Cards
  "Premium Visiting Cards",
  "Matte Finish Business Cards",
  "Glossy Business Cards",
  "Spot UV Business Cards",
  "Embossed Business Cards",
  "Vertical Business Cards",
  "Minimal Business Card Design",

  // Marketing Materials
  "Custom Flyers Printing",
  "Brochure Printing",
  "Tri-Fold Brochures",
  "Event Posters",
  "Roll-Up Banners",
  "Marketing Leaflets",
  "Door Hangers",

  // Stickers & Labels
  "Vinyl Stickers",
  "Custom Logo Stickers",
  "Waterproof Stickers",
  "Product Labels",
  "Packaging Labels",
  "Round Stickers",

  // Apparel
  "Custom T-Shirts",
  "Round Neck T-Shirts",
  "Polo T-Shirts",
  "Corporate Uniform Printing",
  "Hoodie Printing",
  "Custom Caps",

  // Drinkware
  "Personalized Coffee Mugs",
  "Photo Mugs",
  "Corporate Gift Mugs",
  "Travel Mugs Printing",

  // Office Essentials
  "Letterhead Printing",
  "Company Envelopes",
  "Presentation Folders",
  "Notepads Printing",
  "Custom Diaries",

  // Packaging
  "Custom Packaging Boxes",
  "Branded Paper Bags",
  "Food Packaging Labels",
  "Shipping Boxes Printing",

  // Promotional Items
  "Promotional Pens",
  "Corporate Gift Hampers",
  "Custom Keychains",
  "USB Drives with Logo",

  // Religious / Local Market
  "Scented Incense Sticks",
  "Agarbatti Packs",
  "Religious Poster Printing",

  // Events & Occasions
  "Wedding Invitation Cards",
  "Birthday Invitation Cards",
  "Event Tickets Printing",
  "Thank You Cards",
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [randomSuggestions, setRandomSuggestions] = useState([]);
  const inputRef = useRef(null);
  const { scrollY } = useScroll();
  

  // Pick 5 random suggestions when search modal opens
  useEffect(() => {
    if (searchOpen) {
      // Shuffle and take 5
      const shuffled = [...dummySuggestions].sort(() => 0.5 - Math.random());
      setRandomSuggestions(shuffled.slice(0, 5));

      // Auto-focus input
      if (inputRef.current) {
        inputRef.current.focus();
      }

      // Optional: reset query when opening
      setSearchQuery("");
    }
  }, [searchOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Filter suggestions based on query
  const filteredSuggestions = dummySuggestions.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  // What to display in suggestions area
  const displayedSuggestions =
    searchQuery.trim() === "" ? randomSuggestions : filteredSuggestions;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm py-2"
            : "bg-transparent py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Drusti_Logo-removebg-preview.png"
              alt="Drushti Logo"
              width={140}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "font-medium transition-colors",
                  link.featured ? "text-pink-600 hover:text-pink-700" : "hover:text-pink-600"
                )}
              >
                {link.name}
              </Link>
            ))}

            <div className="relative group">
              <button className="flex items-center gap-1 font-medium hover:text-pink-600 transition-colors">
                Products <ChevronDown size={16} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left scale-95 group-hover:scale-100">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-colors group/item",
                      cat.featured
                        ? "font-semibold text-pink-600 bg-pink-50 hover:bg-pink-100"
                        : "text-gray-700 hover:bg-gray-50"
                    )}
                  >
                    <span>{cat.name}</span>
                    {!cat.featured && (
                      <div className="relative group/tooltip">
                        <Lock size={14} className="text-gray-400" />
                        <span className="absolute right-0 bottom-full mb-2 hidden group-hover/tooltip:block px-2 py-1 text-xs bg-gray-800 text-white rounded pointer-events-none whitespace-nowrap">
                          Coming Soon
                        </span>
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="#" className="font-medium hover:text-pink-600 transition-colors">
              Inspiration
            </Link>
            <Link href="#" className="font-medium hover:text-pink-600 transition-colors">
              Support
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative group"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={20} />
              <span className="absolute top-full right-0 mt-2 w-max px-2 py-1 text-xs bg-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity">
                Search
              </span>
            </button>

         

            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={mobileMenuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          className="md:hidden overflow-hidden bg-white border-b border-gray-100"
        >
          <div className="px-5 py-6 space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block py-2 font-medium hover:text-pink-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-2">
              <div className="font-medium text-gray-900 mb-3">Products</div>
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className={cn(
                    "flex items-center justify-between py-2.5 text-gray-700 hover:text-pink-600",
                    cat.featured && "font-semibold text-pink-600"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{cat.name}</span>
                  {!cat.featured && (
                    <div className="flex items-center gap-2 text-gray-400">
                      <Lock size={14} />
                      <span className="text-xs">(soon)</span>
                    </div>
                  )}
                </Link>
              ))}
            </div>

            <hr className="my-4 border-gray-200" />

            <Link
              href="#"
              className="block py-2 font-medium hover:text-pink-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Inspiration
            </Link>
            <Link
              href="#"
              className="block py-2 font-medium hover:text-pink-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              Support
            </Link>
          </div>
        </motion.div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 md:pt-32 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -40, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -40, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Input */}
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, categories..."
                  className="w-full px-6 py-5 text-lg border-b focus:outline-none focus:border-pink-500 transition-colors"
                />
                <button
                  className="absolute right-5 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
                  onClick={() => setSearchOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Suggestions Area */}
             {/* Suggestions Area */}
<div className="max-h-[60vh] overflow-y-auto px-2 py-3">
  <AnimatePresence mode="wait">
    {displayedSuggestions.length > 0 ? (
      displayedSuggestions.map((suggestion, index) => (
        <motion.div
          key={suggestion}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ 
            delay: index * 0.05, 
            duration: 0.25,
            ease: "easeOut"
          }}
          whileHover={{ 
            scale: 1.02, 
            backgroundColor: "#f9fafb",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            transition: { duration: 0.2 }
          }}
          className={cn(
            "flex items-center gap-4 px-5 py-4 rounded-xl cursor-pointer transition-colors",
            "hover:bg-gray-50/80 active:bg-gray-100"
          )}
          onClick={() => {
            alert(`Searching for: ${suggestion}`);
            setSearchOpen(false);
          }}
        >
          {/* Animated icon */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: 8 }}
            transition={{ duration: 0.3 }}
            className="text-pink-500/70 flex-shrink-0"
          >
            <Search size={20} />
          </motion.div>

          <div className="flex-1">
            <span className="text-gray-800 font-medium">{suggestion}</span>
          </div>

          {/* Optional subtle arrow / go hint on hover */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            whileHover={{ opacity: 0.6, x: 0 }}
            className="text-gray-400"
          >
            <ChevronRight size={18} />
          </motion.div>
        </motion.div>
      ))
    ) : (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="px-6 py-16 text-center text-gray-500 italic"
      >
        {searchQuery.trim() 
          ? `No results found for "${searchQuery}"`
          : "Start typing to explore products..."}
      </motion.div>
    )}
  </AnimatePresence>
</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}