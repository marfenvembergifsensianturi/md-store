"use client";
import { useState, Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Ambil query param aktif dari URL
  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search");
  
  const [sortBy, setSortBy] = useState("default");
  const [selectedCat, setSelectedCat] = useState("All");

  // Sinkronisasi state lokal jika query parameter URL berubah (misal diklik dari Navbar)
  useEffect(() => {
    if (category) {
      // Cari teks tombol yang cocok (case-insensitive)
      const listCategories = ["All", "T-Shirts", "Shirts", "Pants", "Sunglasses", "Bags", "Sale"];
      const found = listCategories.find(c => c.toLowerCase() === category.toLowerCase().trim());
      setSelectedCat(found || "All");
    } else {
      setSelectedCat("All");
    }
  }, [category]);

  // Fungsi pengubah URL pas klik tombol kategori di sidebar
  const handleCategoryClick = (cat: string) => {
    setSelectedCat(cat);
    const params = new URLSearchParams(searchParams.toString());
    
    if (cat === "All") {
      params.delete("category"); // Hapus param jika pilih All
    } else {
      params.set("category", cat.toLowerCase()); // Set param jadi lowercase
    }
    
    router.push(`/products?${params.toString()}`);
  };

  // 1. FILTERING DATA (Disesuaikan agar aman dari bentrok huruf besar/kecil)
  let filteredProducts = products;

  if (selectedCat !== "All") {
    filteredProducts = filteredProducts.filter((p) => {
      // Menghilangkan tanda strip (-) khusus untuk T-Shirts jika data json kamu memakai nama "t-shirts" atau "tshirts"
      const productCat = p.category.toLowerCase().replace("-", "").trim();
      const selectedCatNormal = selectedCat.toLowerCase().replace("-", "").trim();
      return productCat === selectedCatNormal;
    });
  }

  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // 2. SORTING DATA
  let sortedProducts = [...filteredProducts];
  if (sortBy === "low") sortedProducts.sort((a, b) => a.price - b.price);
  if (sortBy === "high") sortedProducts.sort((a, b) => b.price - a.price);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-[#FBFBFA] antialiased">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-28 pb-16 grid grid-cols-1 md:grid-cols-[250px,1fr] gap-8 md:gap-12">
        
        <aside className="space-y-4 md:space-y-8 border-b border-zinc-200 md:border-0 pb-4 md:pb-0 overflow-x-auto md:overflow-x-visible whitespace-nowrap md:whitespace-normal scrollbar-none">
          <div>
            <h3 className="font-black uppercase mb-3 md:mb-4 text-xs md:text-sm tracking-wider text-zinc-900">Categories</h3>
            <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2">
              {["All", "T-Shirts", "Shirts", "Pants", "Sunglasses", "Bags", "Sale"].map(cat => (
                <button 
                  key={cat} 
                  /* FIX: Sekarang memanggil fungsi handleCategoryClick agar URL ikut berubah */
                  onClick={() => handleCategoryClick(cat)}
                  className={`text-xs md:text-sm uppercase tracking-wider transition-all block text-left py-0.5 ${
                    selectedCat.toLowerCase() === cat.toLowerCase() 
                      ? "font-black text-amber-700 underline underline-offset-4" 
                      : "text-zinc-500 hover:text-black"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 md:mb-12 border-b border-zinc-200 pb-6">
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight font-serif text-zinc-900">{selectedCat}</h1>
            <select 
              onChange={(e) => setSortBy(e.target.value)} 
              className="bg-white border border-zinc-300 p-3 text-xs font-bold uppercase outline-none cursor-pointer hover:border-black transition-colors w-full sm:w-auto"
            >
              <option value="default">Sort by: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {sortedProducts.length > 0 ? (
              sortedProducts.map((product) => (
                <motion.div key={product.id} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href={`/products/${product.id}`} className="block border border-zinc-200 p-4 bg-white hover:border-amber-700/40 transition-colors relative shadow-sm group">
                    <div className="absolute top-6 left-6 bg-black text-white text-[9px] tracking-widest px-2 py-0.5 font-bold z-10 uppercase font-mono">New</div>
                    
                    <div className="w-full aspect-[4/5] bg-zinc-100 mb-4 overflow-hidden border border-zinc-100 relative">
                      <img 
                        src={product.img} 
                        alt={product.name} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 block" 
                      />
                    </div>
                    
                    <h3 className="font-mono text-sm font-black uppercase mb-1 tracking-tight text-zinc-900 line-clamp-1 group-hover:text-amber-700 transition-colors">{product.name}</h3>
                    <p className="text-xs font-serif italic text-amber-800 font-bold">Rp {product.price.toLocaleString('id-ID')}</p>
                  </Link>
                </motion.div>
              ))
            ) : (
              <p className="text-zinc-500 italic text-sm col-span-full text-center py-12 bg-zinc-50 border border-dashed border-zinc-200">
                No products found. Coba kategori atau kata kunci lain.
              </p>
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
    <Suspense fallback={<div className="p-20 text-center font-mono text-xs uppercase tracking-widest text-zinc-400">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}