"use client";

import { useState } from "react";
import Preview from "./Preview";
import Controls from "./Controls";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Editor() {
  const [layout, setLayout] = useState("horizontal");
  const [font, setFont] = useState("Inter");
  const [color, setColor] = useState("#000000");
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [isFlipped, setIsFlipped] = useState(false);
  const [logo, setLogo] = useState(null);
  const [texture, setTexture] = useState("classic"); 
  
  // Checkout Flow States: 'editing' | 'details' | 'payment' | 'success'
  const [checkoutStep, setCheckoutStep] = useState("editing");
  const [isProcessing, setIsProcessing] = useState(false);

  const [shippingData, setShippingData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [data, setData] = useState({
    name: "John Doe",
    designation: "Software Engineer",
    company: "Acme Corp",
    phone: "+91 98765 43210",
    email: "john@example.com",
    website: "www.johndoe.com"
  });

  const [backData, setBackData] = useState({
    tagline: "Building the future",
    address: "123 Innovation Dr, Tech City, TC 90210",
    service1: "Web Development",
    service2: "App Design"
  });

  const handleCheckout = () => {
    setCheckoutStep("details");
  };

  const startPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
        setIsProcessing(false);
        setCheckoutStep("success");
    }, 2500);
  };

  if (checkoutStep === "success") {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] animate-in fade-in zoom-in duration-700 bg-white/40 backdrop-blur-3xl rounded-[40px] border border-white/20 p-20 shadow-3xl text-center">
            <div className="w-28 h-28 bg-rose-500 rounded-[40px] rotate-12 flex items-center justify-center text-white mb-10 shadow-2xl shadow-rose-500/30">
                <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor font-bold">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h1 className="text-5xl font-black uppercase tracking-tighter mb-4 text-gray-950">Payment Successful</h1>
            <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-xs mb-10">Your elite cards are being prepared for dispatch</p>
            
            <div className="bg-gray-50/50 border border-gray-100 p-8 rounded-[32px] w-full max-w-md mb-10 text-left space-y-4">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Transaction ID</span>
                    <span className="text-gray-950">RZP_{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Order Total</span>
                    <span className="text-rose-600">₹150.00</span>
                </div>
            </div>

            <button 
                onClick={() => setCheckoutStep("editing")}
                className="px-10 py-5 bg-black text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-all shadow-xl"
            >
                Back to Dashboard
            </button>
        </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start relative min-h-[calc(100vh-160px)]">
      {/* Details & Payment Modal Flow */}
      {checkoutStep !== "editing" && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-500">
              <div className="bg-white rounded-[40px] w-full max-w-2xl overflow-hidden shadow-3xl border border-white/20 animate-in slide-in-from-bottom-8 duration-500">
                  {/* Progress Header */}
                  <div className="flex border-b border-gray-100">
                      <div className={cn("flex-1 py-4 text-center text-[10px] font-black uppercase tracking-widest transition-colors", checkoutStep === "details" ? "text-rose-600" : "text-gray-400")}>1. Shipping</div>
                      <div className={cn("flex-1 py-4 text-center text-[10px] font-black uppercase tracking-widest transition-colors", checkoutStep === "payment" ? "text-rose-600" : "text-gray-400")}>2. Payment</div>
                  </div>

                  {checkoutStep === "details" ? (
                      <div className="p-12 space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
                          <header className="space-y-2">
                              <h2 className="text-3xl font-black uppercase tracking-tighter">Delivery Info</h2>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Fill in your coordinates for express delivery</p>
                          </header>

                          <div className="grid grid-cols-2 gap-6">
                              <div className="space-y-1.5 flex flex-col">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                                  <input 
                                    type="text" 
                                    value={shippingData.fullName}
                                    onChange={(e) => setShippingData({...shippingData, fullName: e.target.value})}
                                    placeholder="Johnathan Sterling" 
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-rose-100 focus:border-rose-500 outline-none transition-all font-medium" 
                                  />
                              </div>
                              <div className="space-y-1.5 flex flex-col">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Contact Number</label>
                                  <input 
                                    type="tel" 
                                    value={shippingData.phone}
                                    onChange={(e) => setShippingData({...shippingData, phone: e.target.value})}
                                    placeholder="+91 98..." 
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-rose-100 focus:border-rose-500 outline-none transition-all font-medium" 
                                  />
                              </div>
                              <div className="col-span-2 space-y-1.5 flex flex-col">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                                  <input 
                                    type="email" 
                                    value={shippingData.email}
                                    onChange={(e) => setShippingData({...shippingData, email: e.target.value})}
                                    placeholder="john@sterling.com" 
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-rose-100 focus:border-rose-500 outline-none transition-all font-medium" 
                                  />
                              </div>
                              <div className="col-span-2 space-y-1.5 flex flex-col">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Complete Address</label>
                                  <textarea 
                                    rows={3} 
                                    value={shippingData.address}
                                    onChange={(e) => setShippingData({...shippingData, address: e.target.value})}
                                    placeholder="Flat, Street, Landmark..." 
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-4 focus:ring-rose-100 focus:border-rose-500 outline-none transition-all font-medium resize-none" 
                                  />
                              </div>
                          </div>

                          <div className="flex gap-4 pt-4">
                              <button onClick={() => setCheckoutStep("editing")} className="flex-1 py-5 font-black uppercase tracking-widest text-[11px] text-gray-400 hover:text-gray-950 transition-colors">Abort</button>
                              <button onClick={() => setCheckoutStep("payment")} className="flex-[2] py-5 bg-rose-500 hover:bg-rose-600 text-white rounded-[24px] font-black uppercase tracking-widest text-[11px] shadow-2xl shadow-rose-500/30 transition-all">Proceed to Payment</button>
                          </div>
                      </div>
                  ) : (
                      <div className="p-12 space-y-10 animate-in fade-in slide-in-from-right-4 duration-300">
                          <header className="space-y-2">
                              <h2 className="text-3xl font-black uppercase tracking-tighter">Secure Checkout</h2>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Select your preferred payment method</p>
                          </header>

                          <div className="space-y-4">
                              <div className="p-6 bg-rose-50 border-2 border-rose-500 rounded-[32px] flex items-center justify-between cursor-pointer group hover:scale-[1.02] transition-transform">
                                  <div className="flex items-center gap-5">
                                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-xl shadow-sm">💳</div>
                                      <div>
                                          <p className="text-sm font-black uppercase tracking-tight">Credit / Debit Card</p>
                                          <p className="text-[10px] text-rose-600 font-bold uppercase tracking-widest opacity-60">Visa, Mastercard, RuPay</p>
                                      </div>
                                  </div>
                                  <div className="w-6 h-6 rounded-full border-4 border-rose-500 bg-white" />
                              </div>

                              <div className="p-6 bg-gray-50 border-2 border-transparent hover:border-gray-200 rounded-[32px] flex items-center justify-between cursor-pointer group hover:scale-[1.02] transition-transform">
                                  <div className="flex items-center gap-5">
                                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-xl shadow-sm">📱</div>
                                      <div>
                                          <p className="text-sm font-black uppercase tracking-tight">UPI Payment</p>
                                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Google Pay, PhonePe, Paytm</p>
                                      </div>
                                  </div>
                                  <div className="w-6 h-6 rounded-full border-2 border-gray-200 bg-white" />
                              </div>
                          </div>

                          <div className="flex gap-4 pt-4 border-t border-gray-100">
                             <div className="flex-1">
                                 <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Total Amount</p>
                                 <p className="text-2xl font-black text-rose-600 tracking-tighter">₹150.00</p>
                             </div>
                             <button 
                                onClick={startPayment}
                                disabled={isProcessing}
                                className="flex-[2] py-5 bg-black hover:bg-gray-900 text-white rounded-[24px] font-black uppercase tracking-widest text-[11px] shadow-2xl transition-all flex items-center justify-center gap-3"
                             >
                                {isProcessing ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                        Authenticating...
                                    </>
                                ) : (
                                    "Confirm & Pay with Razorpay"
                                )}
                             </button>
                          </div>
                          
                          <button onClick={() => setCheckoutStep("details")} className="w-full text-center text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors">Back to Shipping</button>
                      </div>
                  )}
              </div>
          </div>
      )}

      {/* Fixed Preview Section (Left/Center) */}
      <div className="w-full lg:flex-1 lg:sticky lg:top-8 h-fit lg:h-[calc(100vh-160px)] flex flex-col items-center justify-center bg-transparent lg:bg-white/40 lg:backdrop-blur-3xl rounded-[40px] border border-white/20 p-4 lg:p-8 shadow-2xl shadow-rose-500/5 overflow-visible">
        <div className="w-full max-w-2xl flex flex-col items-center">
            <Preview 
              data={data} 
              backData={backData}
              layout={layout} 
              font={font} 
              color={color}
              backgroundColor={backgroundColor}
              isFlipped={isFlipped}
              setIsFlipped={setIsFlipped}
              logo={logo}
              texture={texture}
            />
            
            <div className="mt-4 flex flex-col items-center gap-6">
              <button 
                onClick={() => setIsFlipped(!isFlipped)}
                className="group relative px-10 py-5 bg-gray-950 text-white rounded-2xl font-bold shadow-2xl hover:shadow-rose-500/20 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 overflow-hidden text-xs uppercase tracking-widest"
              >
                <span className="relative z-10 flex items-center gap-4">
                    {isFlipped ? "View Front" : "View Back"} 
                    <RotateCw className={cn("w-4 h-4 transition-transform duration-700 ease-out", isFlipped && "rotate-180")} />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
              
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-gray-200" />
                  3D Visualization Stage
                  <span className="w-8 h-[1px] bg-gray-200" />
              </p>
            </div>
        </div>
      </div>

      {/* Independent Scrollable Controls Section (Right) */}
      <div className="w-full lg:w-[480px] h-fit lg:h-[calc(100vh-160px)] lg:overflow-y-auto custom-scrollbar lg:pr-2">
        <Controls 
          data={data} 
          setData={setData}
          backData={backData}
          setBackData={setBackData}
          layout={layout}
          setLayout={setLayout}
          font={font}
          setFont={setFont}
          color={color}
          setColor={setColor}
          backgroundColor={backgroundColor}
          setBackgroundColor={setBackgroundColor}
          logo={logo}
          setLogo={setLogo}
          isFlipped={isFlipped}
          setIsFlipped={setIsFlipped}
          texture={texture}
          setTexture={setTexture}
          onSave={handleCheckout}
        />
      </div>
    </div>
  );
}
