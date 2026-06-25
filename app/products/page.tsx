"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";

// Komponen utama konten untuk menangani useSearchParams
function ProductsContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");
  
  const [sortBy, setSortBy] = useState("default");
  const [selectedCat, setSelectedCat] = useState(category || "All");

  // 1. Logika Filter & Search yang Ditingkatkan
  let filteredProducts = products;

  // Filter berdasarkan Kategori (Case-Insensitive agar tidak error huruf besar/kecil)
  if (selectedCat !== "All") {
    filteredProducts = filteredProducts.filter((p) => 
      p.category.toLowerCase().trim() === selectedCat.toLowerCase().trim()
    );
  }

  // Filter berdasarkan Search Query (Jalankan setelah kategori agar hasil lebih akurat)
  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // 2. Logika Sorting
  let sortedProducts = [...filteredProducts];
  if (sortBy === "low") sortedProducts.sort((a, b) => a.price - b.price);
  if (sortBy === "high") sortedProducts.sort((a, b) => b.price - a.price);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#EFEFEF]">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-8 py-16 grid grid-cols-[250px,1fr] gap-12">
        
        {/* Sidebar Filter */}
        <aside className="space-y-8">
          <div>
            <h3 className="font-black uppercase mb-4 text-sm">Categories</h3>
            {/* Sidebar diperluas agar sesuai dengan semua kategori produk */}
            {["All", "T-Shirts", "Shirts", "Pants", "Sunglasses", "Bags", "Sale"].map(cat => (
              <button 
                key={cat} 
                onClick={() => setSelectedCat(cat)}
                className={`block text-sm py-1 uppercase tracking-wider ${selectedCat === cat ? "font-black underline" : "text-zinc-500 hover:text-black"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Area */}
        <div>
          <div className="flex items-center justify-between mb-12">
            <h1 className="text-4xl font-black uppercase">{selectedCat}</h1>
            <select 
              onChange={(e) => setSortBy(e.target.value)} 
              className="bg-white border border-zinc-300 p-3 text-xs font-bold uppercase outline-none cursor-pointer hover:border-black transition-colors"
            >
              <option value="default">Sort by: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sortedProducts.length > 0 ? (
              sortedProducts.map((product) => (
                <motion.div key={product.id} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href={`/products/${product.id}`} className="block border border-zinc-300 p-4 bg-white hover:border-black transition-colors relative">
                    <div className="absolute top-4 left-4 bg-black text-white text-[10px] px-2 py-1 font-bold z-10 uppercase">New</div>
                    <div className="aspect-square bg-zinc-100 mb-4 overflow-hidden">
                      <img src={product.img} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-black text-sm uppercase mb-1">{product.name}</h3>
                    <p className="text-sm text-zinc-500 font-mono">Rp {product.price.toLocaleString('id-ID')}</p>
                  </Link>
                </motion.div>
              ))
            ) : (
              <p className="text-zinc-500 italic">No products found. Coba kategori atau kata kunci lain.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </motion.main>
  );
}

// Export utama yang dibungkus Suspense agar tidak error
export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}