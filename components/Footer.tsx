"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [footerForm, setFooterForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    const admin2Number = "6281294482418"; 
    const textMessage = `Halo Admin 2 MD STORE,%0A%0ASaya ingin bertanya seputar produk / layanan.%0A%0A*Detail Pengirim:*%0A• Nama: ${encodeURIComponent(footerForm.name)}%0A• Email: ${encodeURIComponent(footerForm.email)}%0A• No. WA: ${encodeURIComponent(footerForm.phone)}%0A%0A*Pesan:*%0A${encodeURIComponent(footerForm.message)}`;

    window.open(`https://wa.me/${admin2Number}?text=${textMessage}`, "_blank");
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <footer className="bg-black text-white pt-24 pb-12 px-8 md:px-12 border-t border-zinc-900">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 border-b border-zinc-800 pb-16">
        
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-left">
           <h2 className="text-4xl font-black uppercase tracking-tighter text-white">MD STORE</h2>
            <p className="text-xm text-zinc-400 leading-relaxed max-w-[450px]">
             Platform re-commerce pakaian preloved brand lokal resmi yang menjamin 100% keaslian produk, standar higienitas sterilisasi UV, dan transaksi aman yang sepenuhnya patuh regulasi.
           </p>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-zinc-900 pt-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-black text-xs uppercase tracking-widest text-zinc-500">Quick Access</h4>
              <ul className="text-sm text-zinc-300 space-y-3 font-medium">
                <li><Link href="/products?sort=new" className="hover:text-amber-500 transition-colors">[✦] New Arrivals</Link></li>
                <li><Link href="/products?sort=best" className="hover:text-amber-500 transition-colors">[✦] Best Sellers</Link></li>
                <li><Link href="/products?category=sale" className="hover:text-amber-500 transition-colors">[✦] Sale Items</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-black text-xs uppercase tracking-widest text-zinc-500">Customer Care</h4>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-zinc-500 font-black uppercase text-[10px] tracking-wider mb-0.5">Jam Operasional</p>
                  <p className="text-zinc-300 font-medium">Senin - Jumat: 09.00 - 18.00 WIB</p>
                </div>
                <div>
                  <p className="text-zinc-500 font-black uppercase text-[10px] tracking-wider mb-0.5">Alamat</p>
                  <p className="text-zinc-300 font-medium leading-relaxed">Jl. Teknologi No. 01, Cikarang</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <h4 className="font-black text-sm uppercase tracking-widest text-zinc-400 mb-6 border-b border-zinc-900 pb-2">
            Hubungi Kami
          </h4>
          
          <div className="grid grid-cols-2 gap-4 mb-6 font-mono text-xs uppercase">
            <a 
              href="https://wa.me/6281221633102?text=Halo%20Admin%201%20MD%20STORE..."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-800 bg-zinc-950 p-4 hover:bg-zinc-900 hover:border-zinc-700 transition-all text-zinc-200 hover:text-white text-center block font-black tracking-wider rounded-sm shadow-inner"
            >
              [WA] Chat Admin 1 ↗
            </a>
            <a 
              href="https://wa.me/6281294482418?text=Halo%20Admin%202%20MD%20STORE..."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-800 bg-zinc-950 p-4 hover:bg-zinc-900 hover:border-zinc-700 transition-all text-zinc-200 hover:text-white text-center block font-black tracking-wider rounded-sm shadow-inner"
            >
              [WA] Chat Admin 2 ↗
            </a>
          </div>

          {isSubmitted ? (
            <div className="bg-zinc-900 border border-zinc-800 p-8 text-center rounded-sm">
              <p className="text-sm font-bold text-amber-500 uppercase tracking-widest animate-pulse">
                Menghubungkan ke WhatsApp Admin 2...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  required 
                  className="bg-zinc-900 p-4 text-sm w-full border border-zinc-800 outline-none focus:border-zinc-600 focus:bg-zinc-900/50 transition-all text-white rounded-sm placeholder-zinc-500" 
                  placeholder="Nama" 
                  value={footerForm.name}
                  onChange={(e) => setFooterForm({...footerForm, name: e.target.value})}
                />
                <input 
                  required 
                  type="email" 
                  className="bg-zinc-900 p-4 text-sm w-full border border-zinc-800 outline-none focus:border-zinc-600 focus:bg-zinc-900/50 transition-all text-white rounded-sm placeholder-zinc-500" 
                  placeholder="Email" 
                  value={footerForm.email}
                  onChange={(e) => setFooterForm({...footerForm, email: e.target.value})}
                />
              </div>
              <input 
                required 
                type="tel" 
                className="bg-zinc-900 p-4 text-sm w-full border border-zinc-800 outline-none focus:border-zinc-600 focus:bg-zinc-900/50 transition-all text-white rounded-sm placeholder-zinc-500" 
                placeholder="Nomor WhatsApp" 
                value={footerForm.phone}
                onChange={(e) => setFooterForm({...footerForm, phone: e.target.value})}
              />
              <textarea 
                required 
                className="bg-zinc-900 p-4 text-sm w-full border border-zinc-800 h-28 outline-none focus:border-zinc-600 focus:bg-zinc-900/50 transition-all text-white rounded-sm placeholder-zinc-500 resize-none" 
                placeholder="Pesan Anda"
                value={footerForm.message}
                onChange={(e) => setFooterForm({...footerForm, message: e.target.value})}
              ></textarea>
              <button 
                type="submit" 
                className="bg-white text-black font-black p-4 text-sm w-full hover:bg-amber-500 hover:text-black uppercase tracking-widest transition-all rounded-sm active:scale-[0.99]"
              >
                Kirim Pesan
              </button>
            </form>
          )}
        </div>

      </div>

      <div className="max-w-[1400px] mx-auto mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
          &copy; 2026 MD STORE. All Rights Reserved.
        </p>
        <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-tight">
          PREMIUM RE-COMMERCE PLATFORM
        </p>
      </div>
    </footer>
  );
}