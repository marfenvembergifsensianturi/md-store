"use client";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SuccessPage() {
  const { clearCart } = useCart();
  // Gunakan state untuk menyimpan orderId agar tidak terjadi Hydration Mismatch
  const [orderId, setOrderId] = useState<string>("");

  useEffect(() => {
    // 1. Panggil clearCart HANYA SEKALI saat komponen pertama kali muncul
    clearCart();

    // 2. Buat ID acak HANYA di sisi client
    const randomId = Math.floor(Math.random() * 9000) + 1000;
    setOrderId(randomId.toString());
    
  }, []); // <--- Array kosong [] ini adalah kunci agar tidak looping!

  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen flex flex-col items-center justify-center bg-[#EFEFEF] p-8"
    >
      <div className="bg-white p-12 border border-black max-w-md w-full text-center shadow-lg">
        {/* Ikon Centang */}
        <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>

        <h1 className="text-3xl font-black uppercase mb-4">ORDER CONFIRMED</h1>
        
        <p className="text-zinc-500 font-mono text-sm mb-8 leading-relaxed">
          Thank you for your purchase. Your order #MDS-{orderId} is being processed.
        </p>

        {/* Tombol Back to Home */}
        <Link 
          href="/" 
          className="block w-full bg-black text-white py-4 font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors"
        >
          BACK TO HOME
        </Link>
      </div>
    </motion.main>
  );
}