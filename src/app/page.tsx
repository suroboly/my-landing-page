"use client";

import React, { useState, useEffect } from "react";
import { 
  Phone, MapPin, Minus, Plus, CheckCircle2, 
  ArrowDown, User, PhoneCall, Award
} from "lucide-react";

// Google Font Import (Next.js এর জন্য layout.js এ এড করাই ভালো, এখানে স্টাইল দিয়ে দিচ্ছি)
const fontStyle = { fontFamily: '"Hind Siliguri", sans-serif' };

const PRODUCTS = [
  {
    id: "code_01",
    name: "কালো স্মার্ট মুর্দা মশারী",
    img: "https://images.unsplash.com/photo-1626557981101-aae6f84aa6ff?q=80&w=400&auto=format&fit=crop", // আপনার images/product_01.jpg এর বদলে ডেমো
    price: 1980
  },
  {
    id: "code_02",
    name: "সবুজ স্মার্ট মুর্দা মশারী",
    img: "https://images.unsplash.com/photo-1597475069317-a9a7b748252c?q=80&w=400&auto=format&fit=crop", // আপনার images/product_02.jpg এর বদলে ডেমো
    price: 1980
  }
];

export default function SmartMashariLanding() {
  // State Management
  const [selectedId, setSelectedId] = useState("code_01");
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({ code_01: 1, code_02: 1 });
  const [deliveryCharge, setDeliveryCharge] = useState(60); // 60 for Dhaka, 100 for Outside
  const [formData, setFormData] = useState({ name: "", phone: "", address: "" });

  // Calculations
  const selectedProduct = PRODUCTS.find(p => p.id === selectedId);
  const currentQty = quantities[selectedId] || 1;
  const productTotal = (selectedProduct?.price || 0) * currentQty;
  const grandTotal = productTotal + deliveryCharge;

  // Handlers
  const handleQtyChange = (id: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta)
    }));
  };

  const scrollToOrder = () => {
    document.getElementById("orderSection")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // এখানে অর্ডার সাবমিট লজিক এবং পিক্সেল ইভেন্ট বসবে
    alert(`অর্ডার কনফার্ম! মোট বিল: ৳${grandTotal}`);
  };

  return (
    <main style={fontStyle} className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-24 md:max-w-md md:mx-auto md:shadow-2xl md:border-x border-slate-200">
      
      {/* --- Header --- */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b py-3 px-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
           {/* Mosque Icon SVG replacement */}
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-green-600">
              <path d="M12 2L4.5 5.65v.7h15v-.7L12 2zM3 7v2h18V7H3zm3 3v8h2v-8H6zm5 0v8h2v-8h-2zm5 0v8h2v-8h-2zM2 20v2h20v-2H2z"/>
           </svg>
           <span className="font-bold text-gray-800 text-lg">Smart Mashari</span>
        </div>
        <a href="tel:01647743407" className="bg-green-600 text-white px-4 py-2 rounded-full text-[11px] font-bold flex items-center gap-2 shadow-md">
           <PhoneCall size={14} /> 01647743407
        </a>
      </header>

      {/* --- Hero Section --- */}
      <section className="bg-white pb-10 text-center rounded-b-[45px] shadow-sm overflow-hidden">
        <div className="px-5 pt-8 mb-6">
            <h1 className="text-[25px] font-black text-gray-900 leading-[1.3] mb-4">
                মুসলমানের শেষ গোসল যেন হয় <br/> <span className="text-green-600">পর্দা, পরিচ্ছন্নতা ও সম্মানের সাথে</span>
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">
                মানুষ ইন্তেকালের পর সাধারণ কাপড় দিয়ে গোসল করালে সতর ঠিক থাকে না। এই সব সমস্যার একটি পরিপূর্ণ সমাধান হলো <b>স্মার্ট মুর্দা মশারী</b>।
            </p>
        </div>

        {/* Stacked Images */}
        <div className="space-y-4 px-4 mb-8">
            <img src="https://images.unsplash.com/photo-1584634731339-252c581abfc5?q=80&w=600&auto=format&fit=crop" className="w-full rounded-3xl shadow-lg border-4 border-white object-cover h-48" alt="Hero 1" />
            <img src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=600&auto=format&fit=crop" className="w-full rounded-3xl shadow-lg border-4 border-white object-cover h-48" alt="Hero 2" />
        </div>

        <div className="px-5">
            <button onClick={scrollToOrder} className="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-green-100 animate-pulse flex items-center justify-center gap-2">
                অর্ডার করতে নিচে যান <ArrowDown size={20} />
            </button>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section className="px-4 mt-8">
          <div className="bg-white p-7 rounded-[35px] border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-800 text-xl mb-5 flex items-center gap-2">
                  <Award className="text-green-600" /> বিশেষ বৈশিষ্ট্য:
              </h3>
              <ul className="space-y-4 text-[15px] text-gray-600 font-medium">
                  {[
                    "চারদিক ঢাকা থাকায় ভেতরের কিছুই দেখা যাবে না।",
                    "উপরে নেট আছে যেন বাতাস ও আলো প্রবেশ করতে পারে।",
                    "মানুষের ঢোকার জন্য আলাদা দরজা সিস্টেম।",
                    "মসজিদে দান করার জন্য সবথেকে উপযুক্ত ও নিরাপদ।"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-green-600 mt-1 shrink-0" /> 
                        <span>{item}</span>
                    </li>
                  ))}
              </ul>
          </div>
      </section>

      {/* --- Product Size Grid --- */}
      <section className="px-4 mt-6">
          <div className="bg-gray-900 rounded-[35px] p-7 text-white shadow-lg text-center relative overflow-hidden">
              {/* Decoration blob */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
              
              <h4 className="font-bold mb-5 text-xs uppercase tracking-widest opacity-70 relative z-10">মশারীটির সঠিক সাইজ</h4>
              <div className="grid grid-cols-3 gap-3 relative z-10">
                  <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                      <p className="text-[9px] font-bold opacity-60">লম্বা</p>
                      <p className="text-base font-black">১০.৫ <span className="text-[10px]">ফুট</span></p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                      <p className="text-[9px] font-bold opacity-60">চওড়া</p>
                      <p className="text-base font-black">৬.৫ <span className="text-[10px]">ফুট</span></p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
                      <p className="text-[9px] font-bold opacity-60">উচ্চতা</p>
                      <p className="text-base font-black">৬.৫ <span className="text-[10px]">ফুট</span></p>
                  </div>
              </div>
          </div>
      </section>

      {/* --- Sadqa Jariya --- */}
      <section className="px-4 mt-6">
          <div className="bg-[#f0fdf4] border border-green-100 rounded-[30px] p-6 text-center shadow-sm">
              <div className="text-2xl text-green-600 mb-2 flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 11a2.4 2.4 0 0 0 0 2l2.96 6 2.96-6a2.4 2.4 0 0 0 0-2L12 5Z"/></svg>
              </div>
              <p className="text-gray-700 italic font-semibold leading-relaxed text-sm">
                  "সাদকায়ে জারিয়া হিসেবে মসজিদে হাদিয়া দিতে পারেন, একবার কিনলে দীর্ঘদিন মানুষের উপকারে আসবে ইনশাআল্লাহ।"
              </p>
          </div>
      </section>

      {/* --- ORDER FORM SECTION --- */}
      <section id="orderSection" className="px-4 mt-10 scroll-mt-24">
          <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden mb-8">
              <div className="bg-green-600 p-6 text-center">
                  <h2 className="text-white text-xl font-black mb-1">অর্ডার ফরম</h2>
                  <p className="text-white/80 text-[10px] font-bold uppercase">ধাপগুলো অনুসরণ করে অর্ডার করুন</p>
              </div>

              <form onSubmit={handleSubmit} className="p-7 space-y-10">
                  
                  {/* Step 1: Product Selection */}
                  <div className="space-y-4">
                      <span className="inline-block bg-[#f0fdf4] text-green-700 px-4 py-1 rounded-full text-[12px] font-bold mb-2 uppercase tracking-wider">ধাপ ১: কালার ও পরিমাণ</span>
                      
                      {PRODUCTS.map((prod) => {
                          const isSelected = selectedId === prod.id;
                          return (
                              <div 
                                key={prod.id}
                                onClick={() => setSelectedId(prod.id)}
                                className={`flex items-center gap-4 p-4 rounded-3xl cursor-pointer border-2 transition-all ${isSelected ? 'border-green-600 bg-[#f0fdf4] shadow-lg shadow-green-100' : 'border-gray-100 bg-white hover:border-green-200'}`}
                              >
                                  <img src={prod.img} className="w-16 h-16 rounded-2xl object-cover border border-gray-100 shadow-sm" alt={prod.name} />
                                  <div className="flex-1">
                                      <h4 className="font-bold text-gray-800 text-[14px] leading-tight mb-1">{prod.name}</h4>
                                      <p className="text-green-600 font-black text-base">৳{prod.price}</p>
                                  </div>
                                  
                                  {/* Quantity Control (Inside Card) */}
                                  <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 shadow-sm" onClick={(e) => e.stopPropagation()}>
                                      <button type="button" onClick={() => handleQtyChange(prod.id, -1)} className="w-8 h-8 flex items-center justify-center font-bold text-gray-400 hover:text-red-500 transition-colors"><Minus size={16}/></button>
                                      <span className="font-bold text-gray-800 w-6 text-center text-sm">{quantities[prod.id]}</span>
                                      <button type="button" onClick={() => handleQtyChange(prod.id, 1)} className="w-8 h-8 flex items-center justify-center bg-green-600 text-white rounded-lg font-bold shadow-md active:scale-90 transition-transform"><Plus size={16}/></button>
                                  </div>
                              </div>
                          );
                      })}
                  </div>

                  {/* Step 2: Address */}
                  <div className="space-y-5">
                      <span className="inline-block bg-blue-50 text-blue-700 px-4 py-1 rounded-full text-[12px] font-bold mb-2 uppercase tracking-wider">ধাপ ২: নাম ও ঠিকানা</span>
                      
                      <div className="flex items-center bg-gray-50 border-2 border-gray-100 rounded-2xl overflow-hidden focus-within:border-green-600 focus-within:bg-white focus-within:shadow-md transition-all">
                          <div className="w-12 h-14 flex items-center justify-center bg-gray-100 text-gray-400"><User size={20}/></div>
                          <input type="text" required placeholder="আপনার নাম" className="flex-1 bg-transparent px-4 py-4 outline-none font-bold text-sm text-slate-900" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div className="flex items-center bg-gray-50 border-2 border-gray-100 rounded-2xl overflow-hidden focus-within:border-green-600 focus-within:bg-white focus-within:shadow-md transition-all">
                          <div className="w-12 h-14 flex items-center justify-center bg-gray-100 text-gray-400"><Phone size={20}/></div>
                          <input type="tel" required placeholder="মোবাইল নাম্বার" className="flex-1 bg-transparent px-4 py-4 outline-none font-bold text-sm text-slate-900" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                      </div>
                      <div className="flex items-start bg-gray-50 border-2 border-gray-100 rounded-2xl overflow-hidden focus-within:border-green-600 focus-within:bg-white focus-within:shadow-md transition-all">
                          <div className="w-12 h-auto self-stretch flex items-center justify-center bg-gray-100 text-gray-400"><MapPin size={20}/></div>
                          <textarea required placeholder="সম্পূর্ণ ঠিকানা (গ্রাম, থানা, জেলা) লিখুন" rows={3} className="flex-1 bg-transparent px-4 py-4 outline-none font-bold text-sm text-slate-900" onChange={(e) => setFormData({...formData, address: e.target.value})}></textarea>
                      </div>
                  </div>

                  {/* Step 3: Delivery */}
                  <div className="space-y-3">
                      <span className="inline-block bg-red-50 text-red-700 px-4 py-1 rounded-full text-[12px] font-bold mb-2 uppercase tracking-wider">ধাপ ৩: ডেলিভারি এলাকা</span>
                      
                      <div className="space-y-3">
                          {[
                              { label: "ঢাকা সিটি", cost: 60, id: 'dhaka' },
                              { label: "ঢাকার বাইরে (All Bangladesh)", cost: 100, id: 'outside' }
                          ].map((opt) => (
                              <div 
                                key={opt.id}
                                onClick={() => setDeliveryCharge(opt.cost)}
                                className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${deliveryCharge === opt.cost ? 'border-green-600 bg-[#f0fdf4]' : 'bg-white border-gray-100 hover:border-green-200'}`}
                              >
                                  <div className="flex items-center gap-3">
                                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryCharge === opt.cost ? 'border-green-600' : 'border-gray-300'}`}>
                                          {deliveryCharge === opt.cost && <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>}
                                      </div>
                                      <span className="text-[14px] font-bold text-gray-700">{opt.label}</span>
                                  </div>
                                  <span className="text-[14px] font-bold text-gray-800">৳{opt.cost}.00</span>
                              </div>
                          ))}
                      </div>
                  </div>

                  {/* Bill Summary */}
                  <div className="pt-2">
                      <div className="bg-gray-50 rounded-[25px] p-6 border-2 border-dashed border-gray-200 mb-6">
                          <div className="flex justify-between items-center mb-2 text-sm text-gray-500 font-medium"><span>মশারীর দাম:</span><span>৳{productTotal}</span></div>
                          <div className="flex justify-between items-center mb-3 text-sm text-gray-500 font-medium"><span>ডেলিভারি চার্জ:</span><span>৳{deliveryCharge}</span></div>
                          <div className="h-px bg-gray-200 mb-3"></div>
                          <div className="flex justify-between items-center"><span className="font-black text-gray-800">সর্বমোট বিল:</span><span className="text-3xl font-black text-green-600 tracking-tighter">৳{grandTotal}</span></div>
                      </div>
                      <button type="submit" className="w-full bg-green-600 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-green-200 hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-3">
                          অর্ডার কনফার্ম করুন <CheckCircle2 size={24} />
                      </button>
                  </div>

              </form>
          </div>
      </section>

      {/* --- Helpline --- */}
      <section className="px-4 mb-8 text-center">
          <div className="bg-white p-7 rounded-[35px] shadow-sm border border-gray-100 inline-block w-full">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">সরাসরি কথা বলতে কল করুন</p>
              <a href="tel:01647743407" className="text-3xl font-black text-gray-800 flex justify-center items-center gap-2">
                 <PhoneCall className="text-green-600" /> 01647743407
              </a>
              <p className="text-[10px] text-gray-400 mt-2 italic font-medium">(২৪ ঘণ্টা আমাদের কল সেন্টার খোলা আছে)</p>
          </div>
      </section>

      {/* --- Sticky Footer --- */}
      <footer className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-100 p-3 z-50">
          <div className="max-w-md mx-auto flex gap-3">
              <a href="https://wa.me/8801647743407" target="_blank" className="w-16 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                {/* Whatsapp Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              </a>
              <button onClick={scrollToOrder} className="flex-1 bg-green-600 text-white rounded-2xl font-black text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center">
                 অর্ডার দিন - ৳{grandTotal}
              </button>
          </div>
      </footer>

    </main>
  );
}