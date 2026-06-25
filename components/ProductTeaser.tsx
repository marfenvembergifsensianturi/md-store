"use client";
import { useState } from "react";
import Link from "next/link";

export default function ProductTeaser() {
  const [activeTab, setActiveTab] = useState("ALL");
  const categories = ["ALL", "MEN", "WOMEN", "KIDS"];

  const collectionProducts = [
    { name: "Digital Noise Graphic T-Shirt", price: "Rp 150.000", cat: "Cotton T-Shirt", img: "/Product1.png" },
    { name: "Self Wash Straight Fit Jeans", price: "Rp 250.000", cat: "Cotton Jeans", img: "/Product2.png" },
    { name: "Distressed Heavy-Weight T-Shirt", price: "Rp 120.000", cat: "Cotton T-Shirt", img: "/Product3.png" },
  ];

  return (
    <section className="max-w-[1400px] mx-auto px-8 py-20">
      
      <div className="border-b border-zinc-300 pb-6 mb-10">
        <h2 className="text-5xl lg:text-6xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
          XIV COLLECTIONS <br />23-24
        </h2>
        
        <div className="flex flex-col sm:flex-row justify-between sm:items-end text-sm font-mono tracking-[0.15em] font-bold gap-6">
          <div className="flex space-x-8 text-zinc-400">
            {categories.map((cat) => (
              <span 
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`cursor-pointer transition-colors pb-2 ${activeTab === cat ? "text-black border-b-2 border-black" : "hover:text-zinc-600"}`}
              >
                {cat}
              </span>
            ))}
          </div>
          <div className="flex space-x-8 text-zinc-700 pb-2">
            <button onClick={() => alert("Membuka Modal Filter...")} className="hover:text-black transition-colors">FILTERS (+)</button>
            <button onClick={() => alert("Mengubah Urutan Sorting...")} className="hover:text-black text-zinc-400 transition-colors">
              SORT BY / <span className="text-black font-black">PRICE TO HIGH</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {collectionProducts.map((prod, idx) => (
          <Link href="/products" key={idx} className="group block cursor-pointer">

            <div className="aspect-[3/4] bg-zinc-300/30 border border-zinc-300/50 relative overflow-hidden flex items-center justify-center">
              <img 
                src={prod.img} 
                alt={prod.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>

            <div className="mt-5 flex flex-col font-sans">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase mb-1">{prod.cat}</span>
              <div className="flex justify-between items-start mt-1">
                <h3 className="text-sm lg:text-base font-bold tracking-tight text-zinc-900 group-hover:underline pr-4">{prod.name}</h3>
                <span className="text-sm lg:text-base font-black font-mono text-black">{prod.price}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-16 mb-28">
        <Link href="/products" className="text-sm font-mono font-bold tracking-[0.2em] uppercase border-b-2 border-black pb-1.5 hover:opacity-60 transition-opacity">
          View More
        </Link>
      </div>

      <div className="border-t border-zinc-300/60 pt-24 pb-16 text-center max-w-3xl mx-auto">
        <h4 className="text-2xl md:text-3xl font-black tracking-tight uppercase mb-6">
          OUR APPROACH TO FASHION DESIGN
        </h4>
        <p className="text-sm md:text-base font-sans text-zinc-600 leading-relaxed tracking-wide lowercase">
          at elegant vogue, we blend creativity with craftsmanship to create fashion that transcends trends and stands the test of time.
        </p>
      </div>
    </section>
  );
}