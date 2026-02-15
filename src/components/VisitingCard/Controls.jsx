"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { Upload, Type, Palette, Layout, CreditCard, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

const fonts = ["Inter", "serif", "monospace", "cursive"];
const colors = ["#000000", "#1e3a8a", "#dc2626", "#166534", "#7e22ce"];
const bgColors = ["#ffffff", "#f3f4f6", "#fff1f2", "#f0fdf4", "#eff6ff"];

const InputGroup = ({ label, children }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">{label}</label>
    {children}
  </div>
);

export default function Controls({ 
  data, 
  setData, 
  backData,
  setBackData,
  layout, 
  setLayout, 
  font, 
  setFont, 
  color, 
  setColor,
  backgroundColor,
  setBackgroundColor,
  logo,
  setLogo,
  isFlipped,
  setIsFlipped,
  texture,
  setTexture,
  onSave
}) {
  const [activeTab, setActiveTab] = useState("content"); // 'content' | 'style'

  const textures = [
    { id: "classic", label: "Classic Matte", icon: "📄" },
    { id: "carbon", label: "Carbon Fiber", icon: "🏁" },
    { id: "marble", label: "Brushed Stone", icon: "🏛️" },
    { id: "glass", label: "Glassmorphism", icon: "💎" },
  ];

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleBackChange = (e) => {
    setBackData({ ...backData, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogo(url);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full max-h-[800px]">
      {/* Tabs Header */}
      <div className="flex border-b">
         <button 
           onClick={() => setActiveTab("content")}
           className={cn(
             "flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors relative",
             activeTab === "content" ? "text-rose-600 bg-rose-50/50" : "text-gray-500 hover:bg-gray-50"
           )}
         >
           <Type className="w-4 h-4" />
           Content
           {activeTab === "content" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600" />}
         </button>
         <button 
           onClick={() => setActiveTab("style")}
           className={cn(
             "flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors relative",
             activeTab === "style" ? "text-rose-600 bg-rose-50/50" : "text-gray-500 hover:bg-gray-50"
           )}
         >
           <Palette className="w-4 h-4" />
           Style
           {activeTab === "style" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600" />}
         </button>
      </div>

      <div className="p-6 overflow-y-auto custom-scrollbar space-y-8">
        
        {activeTab === "content" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* Front Side */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                         <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            Front Side
                         </h3>
                         {!isFlipped && <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Editing</span>}
                    </div>
                    
                    <div className="grid gap-4">
                         <InputGroup label="Company Info">
                            <input
                                name="company"
                                placeholder="Company Name"
                                value={data.company}
                                onChange={handleChange}
                                onFocus={() => setIsFlipped(false)}
                                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all"
                            />
                         </InputGroup>
                         
                         <InputGroup label="Personal Details">
                            <div className="space-y-2">
                                <input
                                    name="name"
                                    placeholder="Full Name"
                                    value={data.name}
                                    onChange={handleChange}
                                    onFocus={() => setIsFlipped(false)}
                                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                                />
                                <input
                                    name="designation"
                                    placeholder="Designation"
                                    value={data.designation}
                                    onChange={handleChange}
                                    onFocus={() => setIsFlipped(false)}
                                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                                />
                            </div>
                         </InputGroup>

                         <InputGroup label="Contact">
                             <div className="space-y-2">
                                <input
                                    name="phone"
                                    placeholder="Phone"
                                    value={data.phone}
                                    onChange={handleChange}
                                    onFocus={() => setIsFlipped(false)}
                                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                                />
                                <input
                                    name="email"
                                    placeholder="Email"
                                    value={data.email}
                                    onChange={handleChange}
                                    onFocus={() => setIsFlipped(false)}
                                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                                />
                                <input
                                    name="website"
                                    placeholder="Website"
                                    value={data.website}
                                    onChange={handleChange}
                                    onFocus={() => setIsFlipped(false)}
                                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                                />
                             </div>
                         </InputGroup>
                    </div>
                </section>

                <hr className="border-gray-100" />

                {/* Back Side */}
                <section className={cn(
                  "space-y-5 p-5 rounded-2xl border transition-all duration-300",
                  isFlipped ? "border-rose-100 bg-rose-50/20" : "border-gray-50"
                )}>
                    <div className="flex items-center justify-between">
                         <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2 tracking-tight">
                            <RotateCw className={cn("w-4 h-4 transition-transform duration-500", isFlipped && "rotate-180")} />
                            Back Surface Details
                         </h3>
                         <button 
                            onClick={() => setIsFlipped(!isFlipped)}
                            className="text-[10px] font-bold uppercase tracking-widest text-rose-600 hover:text-rose-700 bg-rose-50 px-2 py-1 rounded-md transition-colors"
                         >
                            {isFlipped ? "Editing Back" : "Switch to Back"}
                         </button>
                    </div>

                    <div className="grid gap-5">
                         <InputGroup label="Core Message">
                            <input
                                name="tagline"
                                placeholder="Core Brand Message (e.g. Design with Purpose)"
                                value={backData.tagline}
                                onChange={handleBackChange}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
                            />
                            <textarea
                                name="address"
                                placeholder="Business Address or Tagline Detail"
                                value={backData.address}
                                onChange={handleBackChange}
                                rows={3}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:outline-none resize-none transition-all shadow-sm"
                            />
                         </InputGroup>

                         <InputGroup label="Key Verticals / Services">
                             <div className="grid grid-cols-2 gap-3">
                                <input
                                    name="service1"
                                    placeholder="Service A"
                                    value={backData.service1}
                                    onChange={handleBackChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-rose-100 focus:border-rose-500 focus:outline-none transition-all shadow-sm"
                                />
                                <input
                                    name="service2"
                                    placeholder="Service B"
                                    value={backData.service2}
                                    onChange={handleBackChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-rose-100 focus:border-rose-500 focus:outline-none transition-all shadow-sm"
                                />
                             </div>
                         </InputGroup>
                    </div>
                </section>
            </div>
        )}

        {activeTab === "style" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <InputGroup label="Layout">
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
                        <button
                            onClick={() => setLayout("horizontal")}
                            className={cn(
                                "flex-1 py-1.5 text-xs font-medium rounded-md transition-all shadow-sm",
                                layout === "horizontal" ? "bg-white text-gray-900" : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            Horizontal
                        </button>
                        <button
                            onClick={() => setLayout("vertical")}
                            className={cn(
                                "flex-1 py-1.5 text-xs font-medium rounded-md transition-all shadow-sm",
                                layout === "vertical" ? "bg-white text-gray-900" : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            Vertical
                        </button>
                    </div>
                 </InputGroup>

                 <InputGroup label="Logo">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                             {logo ? (
                                 <img src={logo} alt="Logo" className="w-full h-full object-contain" />
                             ) : (
                                 <Upload className="w-6 h-6 text-gray-300" />
                             )}
                        </div>
                        <div className="flex-1">
                            <label className="block w-full text-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 cursor-pointer transition-colors">
                                Upload Logo
                                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                            </label>
                            <p className="text-xs text-gray-400 mt-2 text-center">Recommended: PNG with transparent background</p>
                        </div>
                    </div>
                 </InputGroup>

                 <InputGroup label="Typography">
                    <div className="grid grid-cols-4 gap-2">
                        {fonts.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFont(f)}
                                style={{ fontFamily: f }}
                                className={cn(
                                    "h-10 border rounded-lg text-lg flex items-center justify-center transition-all",
                                    font === f ? "border-rose-500 bg-rose-50 text-rose-600 ring-2 ring-rose-100" : "border-gray-200 hover:border-gray-300"
                                )}
                            >
                                Aa
                            </button>
                        ))}
                    </div>
                 </InputGroup>

                 <InputGroup label="Colors">
                      <div className="grid grid-cols-2 gap-6">
                          <div>
                             <span className="text-[10px] font-bold text-gray-400 mb-3 block uppercase tracking-widest">Text</span>
                             <div className="flex flex-wrap gap-2">
                                 {colors.map((c) => (
                                     <button
                                         key={c}
                                         onClick={() => setColor(c)}
                                         className={cn(
                                             "w-6 h-6 rounded-full border-2 transition-all",
                                             color === c ? "border-rose-500 scale-125 ring-4 ring-rose-50" : "border-transparent hover:scale-110"
                                         )}
                                         style={{ backgroundColor: c }}
                                     />
                                 ))}
                             </div>
                          </div>
                          <div>
                             <span className="text-[10px] font-bold text-gray-400 mb-3 block uppercase tracking-widest">Paper</span>
                             <div className="flex flex-wrap gap-2">
                                 {bgColors.map((c) => (
                                     <button
                                         key={c}
                                         onClick={() => setBackgroundColor(c)}
                                         className={cn(
                                             "w-6 h-6 rounded-full border-2 transition-all",
                                             backgroundColor === c ? "border-rose-500 scale-125 ring-4 ring-rose-50" : "border-gray-200"
                                         )}
                                         style={{ backgroundColor: c }}
                                     />
                                 ))}
                             </div>
                          </div>
                      </div>
                  </InputGroup>

                  <InputGroup label="Surface Finish">
                     <div className="grid grid-cols-2 gap-3">
                        {textures.map((t) => (
                             <button
                                key={t.id}
                                onClick={() => setTexture(t.id)}
                                className={cn(
                                    "p-4 rounded-xl border-2 text-left transition-all group",
                                    texture === t.id 
                                        ? "border-rose-500 bg-rose-50/50 shadow-md" 
                                        : "border-gray-100 bg-gray-50 hover:border-gray-200"
                                )}
                             >
                                <div className="text-xl mb-1 group-hover:scale-110 transition-transform">{t.icon}</div>
                                <div className={cn(
                                    "text-[10px] font-black uppercase tracking-widest",
                                    texture === t.id ? "text-rose-700" : "text-gray-500"
                                )}>
                                    {t.label}
                                </div>
                             </button>
                        ))}
                     </div>
                  </InputGroup>
            </div>
        )}
      </div>

       <div className="p-4 border-t bg-gray-50 mt-auto">
        <button 
            onClick={onSave}
            className="w-full bg-rose-500 hover:bg-rose-600 text-white shadow-xl shadow-rose-500/20 py-5 rounded-[20px] font-black uppercase tracking-[0.2em] text-[11px] transition-all transform hover:-translate-y-1 active:scale-[0.98]"
        >
            Checkout & Pay - ₹150
        </button>
      </div>
    </div>
  );
}
