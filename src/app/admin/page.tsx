"use client";

import React, { useState } from "react";
import { PlusCircle, LayoutDashboard, Link as LinkIcon, CheckCircle2, ArrowLeft, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function AddProduct() {
  const [formData, setFormData] = useState({ name: "", price: "", oldPrice: "", img: "", sizes: "40, 42, 44, 46" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.img.startsWith('http')) return alert("দয়া করে একটি সঠিক ইমেজ লিঙ্ক দিন!");

    const productData = {
      name: formData.name,
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice),
      img: formData.img, // সরাসরি ওয়ার্ডপ্রেস লিঙ্ক
      availableSizes: formData.sizes.split(',').map(s => s.trim())
    };

    try {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (res.ok) {
        alert("প্রোডাক্ট লিঙ্ক সফলভাবে সেভ হয়েছে!");
        window.location.href = "/admin";
      }
    } catch (err) { alert("সার্ভারে সমস্যা!"); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-2xl w-full">
         <Link href="/admin" className="inline-flex items-center gap-2 text-slate-400 font-bold mb-6 hover:text-slate-600 transition">
            <ArrowLeft size={18} /> ড্যাশবোর্ডে ফিরে যান
          </Link>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl space-y-6 border border-white">
          <h1 className="text-3xl font-black italic text-center text-slate-800 uppercase tracking-tighter">Add <span className="text-orange-600">Product Link</span></h1>
          
          {/* Image URL Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">ওয়ার্ডপ্রেস ইমেজ লিঙ্ক (URL)</label>
            <div className="relative">
                <LinkIcon className="absolute left-4 top-4 text-slate-300" size={20} />
                <input required placeholder="https://example.com/wp-content/uploads/image.jpg" 
                    className="w-full p-4 pl-12 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-orange-500 font-medium text-blue-600 text-sm" 
                    onChange={e => setFormData({...formData, img: e.target.value})} 
                />
            </div>
          </div>

          {/* Image Preview Area */}
          {formData.img && formData.img.startsWith('http') && (
            <div className="space-y-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">ছবি প্রিভিউ:</p>
                <div className="w-full h-48 rounded-[2rem] overflow-hidden border-2 border-slate-100 bg-slate-50">
                    <img src={formData.img} alt="Preview" className="w-full h-full object-cover" onError={(e) => {(e.target as any).src='https://placehold.co/600x400?text=Invalid+Image+Link'}} />
                </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">পাঞ্জাবির নাম</label>
            <input required placeholder="পাঞ্জাবির নাম লিখুন" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-orange-500 font-bold" 
              onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">বিক্রয় মূল্য</label>
                <input required type="number" placeholder="1480" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:border-orange-500 font-black text-orange-600" 
                    onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">আগের মূল্য</label>
                <input required type="number" placeholder="1650" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:border-orange-500 font-bold text-slate-400" 
                    onChange={e => setFormData({...formData, oldPrice: e.target.value})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">সাইজসমূহ (কমা দিয়ে)</label>
            <input required defaultValue="40, 42, 44, 46" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:border-orange-500 font-bold text-slate-700" 
              onChange={e => setFormData({...formData, sizes: e.target.value})} />
          </div>

          <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-lg shadow-xl hover:bg-orange-600 transition-all flex items-center justify-center gap-2 active:scale-95">
            <CheckCircle2 size={24} /> প্রোডাক্ট পাবলিশ করুন
          </button>
        </form>
      </div>
    </div>
  );
}