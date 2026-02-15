"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Preview({ 
  data, 
  backData, 
  layout, 
  font, 
  color, 
  backgroundColor, 
  isFlipped, 
  logo,
  texture 
}) {
  const ref = useRef(null);

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Reduced stiffness for smoother, more premium feel
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Shine Effect calculation
  const shineX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const shineY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  return (
    <div className="perspective-2000 flex items-center justify-center py-8 min-h-[400px] w-full bg-transparent overflow-visible">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isFlipped ? 0 : rotateX,
          rotateY: isFlipped ? 0 : rotateY,
          transformStyle: "preserve-3d",
          scale: layout === "vertical" ? 0.65 : 1, // More aggressive scaling for vertical
        }}
        className={cn(
          "relative transition-all duration-500 ease-out",
          layout === "horizontal" ? "w-[540px] h-[320px]" : "w-[320px] h-[540px]"
        )}
      >
        <motion.div
           className="relative w-full h-full preserve-3d"
           initial={false}
           animate={{ rotateY: isFlipped ? 180 : 0 }}
           transition={{ 
             duration: 0.85, 
             type: "spring", 
             stiffness: 80, 
             damping: 15,
             mass: 1.2
           }}
           style={{ transformStyle: "preserve-3d" }}
        >
            {/* FRONT FACE (The Premium Slate) */}
            <div 
                className="absolute inset-0 backface-hidden rounded-[20px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] bg-white border border-gray-100"
                style={{ 
                    fontFamily: font,
                    backgroundColor: backgroundColor,
                }}
            >
                {/* Texture Rendering */}
                {texture === "glass" && (
                     <div className="absolute inset-0 bg-white/20 backdrop-blur-md z-0" />
                )}
                {texture === "carbon" && (
                     <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0" />
                )}
                {texture === "marble" && (
                     <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] z-0" />
                )}
                
                {/* Asymmetric Design Element */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50/50 -skew-x-12 translate-x-1/4 pointer-events-none z-0" />
                
                <div className="relative h-full p-10 flex flex-col justify-between z-10">
                     {/* Header Branding */}
                    <div className="flex justify-between items-start">
                        <div className="flex flex-col gap-1">
                            {logo && (
                                <img src={logo} alt="Logo" className="w-20 h-20 object-contain mb-8 grayscale" style={{ filter: `drop-shadow(0 4px 12px rgba(0,0,0,0.1))` }} />
                            )}
                            <h1 
                                className="text-xl font-black uppercase tracking-[0.25em] leading-tight"
                                style={{ color: color }}
                            >
                                {data.company || "AESTHETIC STUDIO"}
                            </h1>
                            <div className="h-0.5 w-16 bg-current rounded-full" style={{ color: color, opacity: 0.4 }} />
                        </div>
                        <div className="text-[10px] font-bold tracking-widest opacity-20 rotate-90 origin-right translate-y-8">
                            PREMIUM SERIES • 2026
                        </div>
                    </div>

                    {/* Personal Block */}
                    <div className="flex justify-between items-end">
                        <div className="space-y-4">
                            <div>
                                <h2 
                                    className="text-4xl font-bold tracking-tighter"
                                    style={{ color: color }}
                                >
                                    {data.name || "Alex Sterling"}
                                </h2>
                                <p 
                                    className="text-[10px] font-black uppercase tracking-[0.4em] mt-1 opacity-60"
                                    style={{ color: color }}
                                >
                                    {data.designation || "Creative Director"}
                                </p>
                            </div>

                            {/* Minimal Contact info */}
                            <div className="flex flex-col gap-1 text-[11px] font-medium" style={{ color: color, opacity: 0.8 }}>
                                <div className="flex items-center gap-3">
                                    <span className="w-1 h-3 rounded-full bg-current opacity-30" />
                                    <span>{data.phone || "+91 8800 221 000"}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="w-1 h-3 rounded-full bg-current opacity-30" />
                                    <span>{data.email || "hello@sterling-studio.com"}</span>
                                </div>
                            </div>
                        </div>

                        {/* Asymmetric Logo / Graphic */}
                         <div className="text-right flex flex-col items-end gap-3 opacity-30">
                            <div className="w-16 h-16 border-[6px] border-current rounded-3xl flex items-center justify-center font-black text-2xl" style={{ color: color }}>
                                {data.company ? data.company[0] : "S"}
                            </div>
                            <div className="text-[9px] font-bold uppercase tracking-widest leading-none">
                                {data.website || "sterling.design"}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Depth Layers */}
                <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
            </div>

            {/* BACK FACE (The Professional Signature) */}
            <div 
                className="absolute inset-0 backface-hidden rounded-[20px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] bg-gray-950 text-white border border-gray-800"
                style={{ 
                    fontFamily: font,
                    transform: "rotateY(180deg)",
                    backgroundColor: color !== "#000000" && color !== "#ffffff" ? color : "#050505"
                }}
            >
                {/* Grid Design Element */}
                <div className="absolute inset-x-0 top-0 h-full opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] pointer-events-none" />
                
                <div className="relative h-full p-12 flex flex-col items-center justify-between z-10 text-center">
                    {/* Top Branding Bar */}
                    <div className="w-full flex justify-between items-center opacity-40">
                         <div className="h-[1px] flex-1 bg-white/20" />
                         <span className="mx-4 text-[9px] font-bold tracking-[0.4em] uppercase">Private Edition</span>
                         <div className="h-[1px] flex-1 bg-white/20" />
                    </div>

                    {/* Hero Section */}
                    <div className="flex flex-col items-center gap-6">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-white/10 blur-2xl rounded-full scale-150 group-hover:scale-175 transition-transform duration-700" />
                            <div className="w-36 h-36 bg-white/5 backdrop-blur-2xl border border-white/20 rounded-[45px] flex items-center justify-center p-8 shadow-2xl transition-transform duration-700 group-hover:rotate-12">
                                {logo ? (
                                    <img src={logo} alt="Branding" className="w-full h-full object-contain brightness-0 invert opacity-100" />
                                ) : (
                                    <div className="text-3xl font-black italic tracking-tighter text-white/50">
                                        DR
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-2xl font-black uppercase tracking-[0.2em] drop-shadow-lg leading-tight">
                                {backData.tagline || "Visionary Craftsmanship"}
                            </h3>
                            <p className="text-[10px] text-white/40 max-w-[280px] leading-relaxed font-bold tracking-widest uppercase">
                                {backData.address || "12-A Corporate Row, Global Tech Park, CA 90210"}
                            </p>
                        </div>
                    </div>

                    {/* Services Grid (More Premium Style) */}
                    <div className="w-full flex flex-col items-center gap-6">
                        <div className="flex gap-4">
                            {[backData.service1, backData.service2].filter(Boolean).map((s, i) => (
                                <div key={i} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-[0.25em] text-white/90 shadow-lg backdrop-blur-sm">
                                    {s}
                                </div>
                            ))}
                        </div>
                        
                        <div className="text-[9px] font-black text-white/20 tracking-[0.8em] uppercase flex items-center gap-4 w-full">
                            <div className="h-[1px] flex-1 bg-white/5" />
                            AUTHENTIC QUALITY
                            <div className="h-[1px] flex-1 bg-white/5" />
                        </div>
                    </div>
                </div>

                {/* Border Lights */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>
            
            {/* Ultra Shine Filter */}
            <motion.div 
                className="absolute inset-0 z-20 pointer-events-none rounded-[20px] bg-gradient-to-tr from-transparent via-white/[0.08] to-transparent"
                style={{
                    backgroundPosition: useTransform(
                        [shineX, shineY], 
                        ([x, y]) => `${x} ${y}`
                    ),
                    opacity: useTransform(mouseX, [-0.5, 0.5], [0, 0.5]) 
                }}
            />
        </motion.div>
      </motion.div>
    </div>
  );
}
