"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <footer className="bg-black text-white pt-20 pb-10 px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-800 pb-16">
        
        {/* Kolom 1: Logo, Tagline & Quick Links */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-black uppercase tracking-tighter">MD STORE</h2>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-[200px]">Pusat fashion online modern dengan kurasi produk lokal terbaik.</p>
          </div>
          
          <div className="flex flex-col gap-2">
            <h4 className="font-black text-[10px] uppercase text-zinc-600">Quick Access</h4>
            <ul className="text-xs text-zinc-400 space-y-2">
              <li><Link href="/products?sort=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/products?sort=best" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link href="/products?category=sale" className="hover:text-white transition-colors">Sale Items</Link></li>
            </ul>
          </div>
        </div>

        {/* Kolom 2: Customer Care */}
        <div>
          <h4 className="font-black text-xs uppercase text-zinc-400 mb-6">Customer Care</h4>
          <div className="space-y-4 text-xs">
            <div>
              <p className="text-zinc-600 font-bold uppercase">Jam Operasional</p>
              <p className="text-zinc-400">Senin - Jumat: 09.00 - 18.00 WIB</p>
            </div>
            <div>
              <p className="text-zinc-600 font-bold uppercase">Alamat</p>
              <p className="text-zinc-400">Jl. Teknologi No. 01, Cikarang</p>
            </div>
          </div>
        </div>

        {/* Kolom 3 & 4: Formulir Kontak */}
        <div className="md:col-span-2">
          <h4 className="font-black text-xs uppercase text-zinc-400 mb-6">Hubungi Kami</h4>
          {isSubmitted ? (
            <div className="bg-zinc-900 border border-zinc-700 p-6 text-center animate-pulse">
              <p className="text-sm font-bold text-white uppercase">Harap tunggu, admin kami akan segera menghubungi Anda.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required className="bg-zinc-900 p-3 text-xs w-full border border-zinc-800" placeholder="Nama Anda" />
                <input required type="email" className="bg-zinc-900 p-3 text-xs w-full border border-zinc-800" placeholder="Email" />
              </div>
              <input 
                required 
                type="tel" 
                className="bg-zinc-900 p-3 text-xs w-full border border-zinc-800" 
                placeholder="Nomor WhatsApp (Contoh: 0812xxxx)" 
              />
              <textarea required className="bg-zinc-900 p-3 text-xs w-full border border-zinc-800 h-24" placeholder="Pesan Anda"></textarea>
              <button type="submit" className="bg-white text-black font-black p-3 text-xs w-full hover:bg-zinc-200 uppercase transition-all">
                Kirim Pesan
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-[1400px] mx-auto mt-10 text-center md:text-left">
        <p className="text-[10px] text-zinc-600 uppercase">© 2026 MD STORE. All Rights Reserved.</p>
      </div>
    </footer>
  );
}