"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";

function ProductsContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");
  
  const [sortBy, setSortBy] = useState("default");
  const [selectedCat, setSelectedCat] = useState(category || "All");

  let filteredProducts = products;

  if (selectedCat !== "All") {
    filteredProducts = filteredProducts.filter((p) => 
      p.category.toLowerCase().trim() === selectedCat.toLowerCase().trim()
    );
  }

  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  let sortedProducts = [...filteredProducts];
  if (sortBy === "low") sortedProducts.sort((a, b) => a.price - b.price);
  if (sortBy === "high") sortedProducts.sort((a, b) => b.price - a.price);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#EFEFEF]">
      <Navbar />
      
      {/* Perubahan: grid-cols-1 di mobile, baru grid-cols-[250px,1fr] di desktop */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-16 grid grid-cols-1 md:grid-cols-[250px,1fr] gap-8 md:gap-12">
        
        {/* Sidebar Filter: Menjadi horizontal scroll di mobile, tetap vertikal di desktop */}
        <aside className="space-y-4 md:space-y-8 border-b border-zinc-300 md:border-0 pb-4 md:pb-0 overflow-x-auto md:overflow-x-visible whitespace-nowrap md:whitespace-normal scrollbar-none">
          <div>
            <h3 className="font-black uppercase mb-3 md:mb-4 text-xs md:text-sm tracking-wider">Categories</h3>
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2">
              {["All", "T-Shirts", "Shirts", "Pants", "Sunglasses", "Bags", "Sale"].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCat(cat)}
                  className={`text-xs md:text-sm uppercase tracking-wider transition-all ${selectedCat === cat ? "font-black underline" : "text-zinc-500 hover:text-black"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div>
          {/* Perubahan Header: Tumpuk vertikal di mobile, sejajar di desktop */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">{selectedCat}</h1>
            <select 
              onChange={(e) => setSortBy(e.target.value)} 
              className="bg-white border border-zinc-300 p-3 text-xs font-bold uppercase outline-none cursor-pointer hover:border-black transition-colors w-full sm:w-auto"
            >
              <option value="default">Sort by: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          {/* Product Grid: 1 kolom di HP kecil, 2 kolom di HP besar/tablet, 3 kolom di desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {sortedProducts.length > 0 ? (
              sortedProducts.map((product) => (
                <motion.div key={product.id} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href={`/products/${product.id}`} className="block border border-zinc-300 p-4 bg-white hover:border-black transition-colors relative">
                    <div className="absolute top-4 left-4 bg-black text-white text-[10px] px-2 py-1 font-bold z-10 uppercase">New</div>
                    <div className="aspect-square bg-zinc-100 mb-4 overflow-hidden">
                      <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-black text-sm uppercase mb-1 tracking-tight line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-zinc-500 font-mono">Rp {product.price.toLocaleString('id-ID')}</p>
                  </Link>
                </motion.div>
              ))
            ) : (
              <p className="text-zinc-500 italic text-sm col-span-full">No products found. Coba kategori atau kata kunci lain.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </motion.main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}