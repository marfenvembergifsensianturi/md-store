"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; 
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Link from "next/link";
import { products } from "@/data/products";

export default function Home() {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-[#EFEFEF] antialiased"
    >
      <Navbar />
      <Hero />
      
      {/* Kategori Visual */}
      <section className="max-w-[1400px] mx-auto px-8 py-16">
        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((product) => (
            <Link href={`/products?category=${product.category}`} key={product.id} className="group relative aspect-[3/4] bg-zinc-200 overflow-hidden border border-zinc-300">
              <img 
                src={product.img} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="text-white font-black text-xl uppercase tracking-tighter">{product.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black uppercase">Best Sellers</h2>
          <Link href="/products" className="text-xs font-bold uppercase underline hover:text-zinc-500">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.slice(0, 3).map((product) => (
            <Link 
              href={`/products/${product.id}`} 
              key={product.id} 
              className="group border border-zinc-300 p-4 bg-white hover:border-black transition-colors"
            >
              <div className="aspect-square bg-zinc-100 mb-4 overflow-hidden">
                <img 
                  src={product.img} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <h3 className="font-black text-sm uppercase mb-1">{product.name}</h3>
              <p className="text-xs text-zinc-500 font-mono">$ {product.price}.00</p>
            </Link>
          ))}
        </div>
      </section>

      <Features />
      
      <Footer />
    </motion.main>
  );
}