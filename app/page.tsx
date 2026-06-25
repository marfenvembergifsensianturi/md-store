"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-[#FBFBFA] antialiased text-zinc-900 font-sans tracking-tight"
    >
      <Navbar />

      <Hero />

      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-28 border-t border-b border-zinc-200 bg-white relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-[2px] bg-gradient-to-r from-transparent via-amber-700 to-transparent" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono tracking-[0.3em] text-amber-700 uppercase block mb-3 font-bold">
              ✦ SUSTAINABLE FASHION SIRKULAR
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-zinc-900 leading-none font-serif">
              Platform <br /><span className="font-black italic text-amber-700">Re-Commerce</span>
            </h2>
            <p className="text-[10px] font-mono text-zinc-400 uppercase mt-4 tracking-widest">
              Standardisasi & Higienitas Terpilih
            </p>
          </div>
          <div className="lg:col-span-7 border-l-2 border-amber-700/20 pl-0 lg:pl-12">
            <blockquote className="text-xl md:text-2xl font-extralight text-zinc-800 leading-relaxed font-serif italic">
              "Solusi e-commerce barang preloved lokal terpercaya, higienis, dan sepenuhnya patuh regulasi demi menyambut era baru perdagangan sirkular fesyen Indonesia."
            </blockquote>
            <div className="mt-8 flex gap-6 text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
              <span>•</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-24">
        <div className="mb-20 text-center">
          <span className="text-[20px] font-mono tracking-[0.2em] text-amber-700 uppercase block mb-2 font-bold">EXECUTIVE SUMMARY</span>
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-zinc-900 font-serif">
            Analisis Pasar & Urgensi
          </h3>
          <div className="w-12 h-[2px] bg-amber-700 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 border border-zinc-200 relative shadow-sm hover:shadow-md transition-shadow group">
            <div className="absolute top-0 left-0 w-[3px] h-full bg-amber-700 transition-all" />
            <span className="font-mono text-xl text-amber-700 block mb-3 font-bold">✦ URGENSI KEAMANAN</span>
            <h4 className="font-serif text-xl font-bold text-zinc-900 mb-4">Jaminan Kesehatan & Orisinalitas</h4>
            <p className="text-base text-zinc-600 leading-relaxed font-light">
              Konsumen membutuhkan jaminan mutlak bahwa barang yang mereka beli bebas dari risiko kesehatan dan pemalsuan yang sering terjadi di pasar barang bekas ilegal (balpres).
            </p>
          </div>
          
          <div className="bg-white p-8 border border-zinc-200 relative shadow-sm hover:shadow-md transition-shadow group">
            <div className="absolute top-0 left-0 w-[3px] h-full bg-zinc-900 transition-all" />
            <span className="font-mono text-xl text-zinc-900 block mb-3 font-bold">✦ KEPATUHAN REGULASI</span>
            <h4 className="font-serif text-xl font-bold text-zinc-900 mb-4">Sirkulasi Brand Lokal Resmi</h4>
            <p className="text-base text-zinc-600 leading-relaxed font-light">
              Pemerintah semakin ketat terhadap impor pakaian bekas ilegal. MD Store hadir sebagai platform legal yang berfokus pada sirkulasi brand lokal and preloved resmi yang patuh hukum.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
          <div>
            <span className="text-[11px] font-mono tracking-[0.2em] text-zinc-400 uppercase block mb-1">LIVE ARCHIVE</span>
            <h3 className="text-2xl md:text-3xl font-light uppercase tracking-tighter text-zinc-900 font-serif">Koleksi Pilihan <span className="font-bold italic text-amber-700">Tersedia</span></h3>
          </div>
          <span className="text-xs font-mono text-amber-800 uppercase tracking-widest bg-amber-50 border border-amber-200 px-4 py-1.5 font-bold">
            [ ONE-OF-ONE STOCK ]
          </span>
        </div>
        
        <div className="bg-white border border-zinc-200 p-6 shadow-sm">
          <Features />
        </div>
      </section>

      <section className="bg-[#F4F4F2] border-t border-b border-zinc-200 py-28 px-4 md:px-8 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-20 text-center max-w-[700px] mx-auto">
            <span className="text-[11px] font-mono tracking-[0.2em] text-amber-700 uppercase block mb-2 font-bold">
              OPERATIONAL STANDARDS
            </span>
            <h3 className="text-3xl md:text-5xl font-light tracking-tighter text-zinc-900 font-serif">
              Tiga Pilar Kepercayaan
            </h3>
            <p className="text-sm text-zinc-500 mt-4 font-light max-w-[500px] mx-auto">
              Sistem operasional premium yang menjamin orisinalitas produk serta higienitas tanpa kompromi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-zinc-200 shadow-sm relative group hover:-translate-y-1 transition-transform">
              <span className="absolute top-6 right-8 font-serif italic text-zinc-200 text-4xl font-bold group-hover:text-amber-700/20 transition-colors">I</span>
              <h4 className="font-serif font-bold text-lg text-zinc-900 mb-3 tracking-wide">🧼 STERILISASI MEDIS</h4>
              <p className="text-xs md:text-sm text-zinc-600 font-light leading-relaxed">
                Jaminan pakaian dicuci dengan detergen antiseptik, disetrika uap suhu tinggi, and disterilisasi sinar UV.
              </p>
            </div>
            <div className="bg-white p-8 border border-zinc-200 shadow-sm relative group hover:-translate-y-1 transition-transform">
              <span className="absolute top-6 right-8 font-serif italic text-zinc-200 text-4xl font-bold group-hover:text-amber-700/20 transition-colors">II</span>
              <h4 className="font-serif font-bold text-lg text-zinc-900 mb-3 tracking-wide">🔍 VERIFIKASI DIGITAL</h4>
              <p className="text-xs md:text-sm text-zinc-600 font-light leading-relaxed">
                Setiap produk wajib melewati pemeriksaan fisik ketat dari tim ahli dan memiliki sertifikat orisinalitas digital.
              </p>
            </div>
            <div className="bg-white p-8 border border-zinc-200 shadow-sm relative group hover:-translate-y-1 transition-transform">
              <span className="absolute top-6 right-8 font-serif italic text-zinc-200 text-4xl font-bold group-hover:text-amber-700/20 transition-colors">III</span>
              <h4 className="font-serif font-bold text-lg text-zinc-900 mb-3 tracking-wide">🤝 ESCROW TRANSAKSI</h4>
              <p className="text-xs md:text-sm text-zinc-600 font-light leading-relaxed">
                Dana ditahan aman dalam rekening bersama sebelum pembeli menyetujui kondisi fisik barang preloved resmi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-28 border-b border-zinc-200 bg-white relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="mb-20 text-center">
          <span className="text-[11px] font-mono tracking-[0.3em] text-amber-700 uppercase block mb-2 font-bold">
            PLATFORM MATRIX
          </span>
          <h3 className="text-3xl md:text-6xl font-light tracking-tighter text-zinc-900 font-serif">
            The <span className="font-black italic text-amber-700">Benchmark</span> Matrix
          </h3>
          <div className="w-16 h-[2px] bg-amber-700 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1100px] mx-auto items-stretch">
          
          <div className="border-2 border-zinc-400 bg-gradient-to-br from-white to-zinc-50 p-8 md:p-12 flex flex-col justify-between shadow-[0px_10px_30px_rgba(0,0,0,0.02)] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-[4px] h-full bg-zinc-400" />
            <span className="absolute top-4 right-6 bg-zinc-500 text-white text-[9px] tracking-[0.2em] px-3 py-1 font-black uppercase rounded-full shadow-sm">
              OLD STANDARD
            </span>

            <div>
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-2 font-black">✦ CONVENTIONAL TRADING</span>
              <h4 className="text-2xl font-serif text-zinc-900 font-black tracking-wide uppercase mb-8 pb-4 border-b border-zinc-200">
                MARKETPLACE TRADISIONAL
              </h4>
              
              <div className="space-y-6">
                <div className="flex justify-between items-baseline border-b border-zinc-200 pb-3">
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Verifikasi Asli</span>
                  <span className="text-base font-serif font-bold italic text-zinc-400">Tergantung Penjual</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-zinc-200 pb-3">
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Standar Higienitas</span>
                  <span className="text-base font-serif font-bold italic text-zinc-400">Tidak Ada</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-zinc-200 pb-3">
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Keamanan Transaksi</span>
                  <span className="text-base font-serif font-bold italic text-zinc-400">Escrow Dasar</span>
                </div>
                <div className="flex justify-between items-baseline pb-3">
                  <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Kepatuhan Hukum</span>
                  <span className="text-base font-serif font-bold italic text-zinc-400">Area Abu-Abu (Impor)</span>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-zinc-500 font-mono mt-8 uppercase tracking-wider border-t border-zinc-200 pt-4 leading-relaxed">
              * Rentan terhadap risiko kontaminasi kesehatan dan maraknya peredaran barang palsu / balpres ilegal.
            </p>
          </div>

          <div className="border-2 border-amber-600 bg-gradient-to-br from-white to-amber-50/10 p-8 md:p-12 flex flex-col justify-between shadow-[0px_20px_50px_rgba(180,83,9,0.06)] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-[4px] h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600" />
            <span className="absolute top-4 right-6 bg-amber-700 text-white text-[9px] tracking-[0.2em] px-3 py-1 font-black uppercase rounded-full shadow-sm">
              PREMIUM STANDARD
            </span>

            <div>
              <span className="text-[10px] font-mono tracking-widest text-amber-700 uppercase block mb-2 font-black">✦ NEXT-GEN RE-COMMERCE</span>
              <h4 className="text-2xl font-serif text-zinc-900 font-black tracking-wide uppercase mb-8 pb-4 border-b border-amber-200/60">
                MD STORE SYSTEM
              </h4>
              
              <div className="space-y-6">
                <div className="flex justify-between items-baseline border-b border-amber-200/40 pb-3">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Verifikasi Asli</span>
                  <span className="text-base font-serif font-black italic text-amber-900">✦ Tersertifikasi Resmi</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-amber-200/40 pb-3">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Standar Higienitas</span>
                  <span className="text-base font-serif font-black italic text-amber-900">✦ Sterilisasi Medis & UV</span>
                </div>
                <div className="flex justify-between items-baseline border-b border-amber-200/40 pb-3">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Keamanan Transaksi</span>
                  <span className="text-base font-serif font-black italic text-amber-900">✦ Escrow Berbasis Kondisi</span>
                </div>
                <div className="flex justify-between items-baseline pb-3">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Kepatuhan Hukum</span>
                  <span className="text-base font-serif font-black italic text-amber-800 bg-amber-500/10 px-2 py-0.5 border border-amber-500/20">✦ 100% Legal & Lokal</span>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-amber-800 font-mono font-bold mt-8 uppercase tracking-wider border-t border-amber-200/40 pt-4 leading-relaxed">
              🛡️ Menjamin sirkulasi produk sirkular yang higienis, aman, dan sepenuhnya mematuhi regulasi pemerintah.
            </p>
          </div>

        </div>
      </section>  

      <section className="bg-[#FBFBFA] text-zinc-900 text-center py-28 px-4 border-t border-b border-zinc-200 relative">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-[800px] mx-auto relative z-10">
          <span className="text-[20px] font-mono tracking-[0.3em] text-amber-700 uppercase block mb-4 font-bold">
            ✦ THE SIRKULAR FASHION FUTURE
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-zinc-900 font-serif mb-6 leading-none">
            Masa Depan <span className="font-black italic text-amber-700">Fashion</span> Sirkular
          </h2>
          <p className="text-zinc-600 font-light text-xs md:text-base tracking-widest max-w-[600px] mx-auto mb-10 uppercase leading-relaxed font-mono">
            Menjadikan gaya hidup preloved sebagai pilihan utama yang bergengsi, bersih, dan berdampak positif bagi bumi Indonesia.
          </p>
          <a 
            href="/products" 
            className="inline-block border border-amber-700 bg-amber-700 text-white font-mono text-xm font-black tracking-widest px-10 py-4 hover:bg-transparent hover:text-amber-700 transition-all duration-300 shadow-md"
          >
            DISCOVER ARCHIVE ↗
          </a>
        </div>
      </section>

      <Footer />
    </motion.main>
  );
}