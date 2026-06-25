"use client";
import { useState } from "react";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[999] font-mono text-xs">
      {/* Balon Menu Pilihan (Hanya muncul kalau tombol utama diklik) */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white border-2 border-black p-4 w-64 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-in slide-in-from-bottom-5 duration-200 flex flex-col gap-3">
          <p className="font-black text-[10px] uppercase text-zinc-500 border-b border-zinc-200 pb-1.5 tracking-wider">
            ⚡ MD STORE CENTER
          </p>
          
          {/* Opsi 1: Mau Jual Barang */}
          <div>
            <p className="font-bold text-black uppercase text-[11px] mb-1">Mau Jual / Titip Barang?</p>
            <a 
              href="https://wa.me/6281221633102?text=Halo%20Admin%201,%20saya%20mau%20tanya%20syarat%20dan%20ketentuan%20untuk%20jual/titip%20barang%20thrift%20saya%20di%20MD%20STORE."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-3 py-2 text-center block font-black uppercase tracking-tight hover:bg-zinc-800 transition-colors text-[10px]"
            >
              Hubungi Admin 1 ↗
            </a>
          </div>

          {/* Opsi 2: Mau Tanya-tanya */}
          <div>
            <p className="font-bold text-black uppercase text-[11px] mb-1">Mau Tanya Detail Produk?</p>
            <a 
              href="https://wa.me/6281294482418?text=Halo%20Admin%202,%20saya%20mau%20tanya-tanya%20kondisi%20dan%20detail%20sizing%20produk%20yang%20ada%20di%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black bg-zinc-100 text-black px-3 py-1.5 text-center block font-black uppercase tracking-tight hover:bg-black hover:text-white transition-colors text-[10px]"
            >
              Hubungi Admin 2 ↗
            </a>
          </div>
        </div>
      )}

      {/* Tombol Utama Mengambang */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-black text-white border-2 border-black px-5 py-3.5 font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center gap-2 active:scale-95"
      >
        <span>{isOpen ? "✕ CLOSE" : "💬 HUBUNGI KAMI"}</span>
      </button>
    </div>
  );
}