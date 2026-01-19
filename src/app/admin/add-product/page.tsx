"use client";

import React, { useState, useEffect } from "react";
import { ShoppingCart, Phone, MapPin, Trash2, RefreshCw, Package, ShieldCheck, AlertTriangle, ExternalLink, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [fraudData, setFraudData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      const data = await res.json();
      setOrders(data);
      // প্রতিটি নাম্বারের জন্য ফ্রড চেক
      data.forEach((order: any) => getFraudScore(order.phone));
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  const getFraudScore = async (phone: string) => {
    if (fraudData[phone]) return;
    try {
      const res = await fetch(`http://localhost:5000/api/fraud-check/${phone}`);
      const data = await res.json();
      setFraudData((prev: any) => ({ ...prev, [phone]: data }));
    } catch (err) { console.log(err); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const deleteOrder = async (id: string) => {
    if(confirm("অর্ডারটি ডিলিট করতে চান?")) {
      await fetch(`http://localhost:5000/api/orders/${id}`, { method: 'DELETE' });
      fetchOrders();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row font-sans antialiased">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-slate-900 text-white p-6 lg:sticky lg:top-0 lg:h-screen shadow-2xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-black italic tracking-tighter text-orange-500">Hayaat</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] mt-2">Dashboard</p>
        </div>
        <nav className="space-y-3">
          <Link href="/admin" className="flex items-center gap-3 bg-orange-600 p-4 rounded-2xl font-bold shadow-lg shadow-orange-900/30">
            <ShoppingCart size={20} /> অর্ডার লিস্ট
          </Link>
          <Link href="/admin/add-product" className="flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-white p-4 rounded-2xl font-bold transition-all">
            <PlusCircle size={20} /> প্রোডাক্ট লিঙ্ক এড করুন
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <h1 className="text-3xl font-black text-slate-800 italic uppercase tracking-tighter">Recent <span className="text-orange-600">Orders</span></h1>
          <button onClick={fetchOrders} className="bg-white px-6 py-3 rounded-2xl border shadow-sm flex items-center gap-3 font-black text-slate-600 active:scale-95 transition-all">
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} /> রিফ্রেশ করুন
          </button>
        </div>

        <div className="grid gap-6">
          {orders.map((order) => {
            const fraud = fraudData[order.phone];
            const successRate = fraud ? Math.round((fraud.success / (fraud.success + fraud.failure)) * 100) : 0;

            return (
              <div key={order._id} className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-white flex flex-col md:flex-row gap-8 items-center group transition-all hover:border-orange-100">
                
                {/* Product Image from URL */}
                <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                    <img src={order.productImg} className="w-full h-full rounded-[2.5rem] object-cover bg-slate-100 shadow-inner" alt="Product" />
                    <div className="absolute -top-2 -right-2 bg-orange-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-xs shadow-lg border-4 border-white">
                        {order.quantity}x
                    </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="font-black text-2xl text-slate-800 mb-1">{order.customerName}</h3>
                    <div className="flex flex-wrap gap-4 text-slate-500 font-bold text-sm">
                      <a href={`tel:${order.phone}`} className="flex items-center gap-1.5 text-orange-600 hover:underline"><Phone size={16}/> {order.phone}</a>
                      <span className="flex items-center gap-1.5"><MapPin size={16}/> {order.address}</span>
                    </div>
                  </div>

                  {/* Fraud Check Status */}
                  <div className={`p-4 rounded-3xl border inline-block ${successRate >= 70 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                    {fraud ? (
                        <div className="flex items-center gap-3">
                            {successRate >= 70 ? <ShieldCheck className="text-green-600" /> : <AlertTriangle className="text-red-600" />}
                            <div>
                                <p className={`text-[10px] font-black uppercase tracking-widest ${successRate >= 70 ? 'text-green-700' : 'text-red-700'}`}>Trust Score: {successRate}%</p>
                                <p className="text-[9px] font-bold text-slate-500">সাফল্য: {fraud.success} | ব্যর্থতা: {fraud.failure}</p>
                            </div>
                        </div>
                    ) : <p className="text-xs font-bold text-slate-300 italic animate-pulse">Checking Trust Score...</p>}
                  </div>

                  <div className="flex gap-2">
                    <span className="bg-slate-100 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase text-slate-600">{order.productName}</span>
                    <span className="bg-orange-50 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase text-orange-600">Size: {order.size}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-3">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">মোট বিল</p>
                  <p className="text-4xl font-black text-slate-900 tracking-tighter">৳{order.totalBill}</p>
                  <div className="flex gap-2 mt-2">
                     <button onClick={() => deleteOrder(order._id)} className="p-4 bg-slate-50 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all">
                        <Trash2 size={22} />
                      </button>
                      <button className="p-4 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-widest px-6 shadow-lg shadow-slate-200">
                        Confirm Order
                      </button>
                  </div>
                </div>
              </div>
            );
          })}
          {orders.length === 0 && (
            <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
                <ShoppingCart size={64} className="text-slate-100" />
                <p className="font-black text-slate-300 italic text-xl uppercase tracking-widest">কোনো অর্ডার নেই!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}