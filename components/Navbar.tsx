"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsMenuOpen(false);
      router.push(`/products?search=${searchQuery.toLowerCase()}`);
    }
  };

  return (
    <nav className="w-full bg-[#EFEFEF] border-b border-zinc-300 sticky top-0 z-50">
      
      {/* Navbar Header (Bagian yang selalu terlihat) */}
      {/* Perubahan: px-4 untuk mobile, px-8 untuk desktop */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        
        <div className="flex items-center space-x-4 md:space-x-8">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="hover:opacity-50 transition-opacity p-1"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          <Link href="/" className="font-black text-lg tracking-tighter">MD STORE</Link>
        </div>

        {/* Menu Tengah Desktop (Tetap tersembunyi di mobile) */}
        <div className="hidden md:flex space-x-6 text-sm font-bold uppercase">
          <Link href="/" className="hover:underline underline-offset-4">Home</Link>
          <Link href="/products" className="hover:underline underline-offset-4">Shop</Link>
          <Link href="/products?sort=new" className="hover:underline underline-offset-4">New Arrival</Link>
          <Link href="/products?sort=best" className="hover:underline underline-offset-4">Best Seller</Link>
        </div>

        {/* Tombol Cart: Ukuran disesuaikan sedikit agar pas di layar kecil */}
        <Link href="/cart" className="flex items-center border border-zinc-900 rounded-full px-4 md:px-5 py-2 md:py-2.5 bg-black text-white text-xs font-bold gap-2 md:gap-3 hover:bg-zinc-800 transition-all">
          <span>CART</span>
          <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center font-mono text-[11px]">{cartCount}</span>
        </Link>
      </div>

      {/* MEGA MENU - RESPONSIVE MODIFIED */}
      {isMenuOpen && (
        <div className="w-full bg-[#EFEFEF] border-t border-zinc-300 p-6 md:p-8 transition-all duration-300 ease-in-out">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            
            {/* 1. Search Section */}
            <div className="md:col-span-2">
              <form onSubmit={handleSearch} className="flex flex-col gap-2">
                <label className="text-[10px] font-black uppercase text-zinc-500">I am looking for...</label>
                <div className="flex border-b-2 border-black pb-1">
                  <input 
                    type="text" 
                    placeholder="SEARCH PRODUCTS..." 
                    className="flex-1 bg-transparent text-lg md:text-3xl font-black uppercase outline-none placeholder:text-zinc-400 w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit" className="font-bold uppercase text-xs hover:underline ml-2">Search</button>
                </div>
              </form>
            </div>

            {/* 2. Main Navigation Links (HANYA MUNCUL DI MOBILE / LAYAR KECIL) */}
            <div className="flex flex-col gap-3 md:hidden border-b border-zinc-300 pb-6">
              <h4 className="font-black text-xs uppercase text-zinc-400">Navigation</h4>
              <ul className="grid grid-cols-2 gap-2 text-sm font-black uppercase">
                <li><Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
                <li><Link href="/products" onClick={() => setIsMenuOpen(false)}>Shop</Link></li>
                <li><Link href="/products?sort=new" onClick={() => setIsMenuOpen(false)}>New Arrival</Link></li>
                <li><Link href="/products?sort=best" onClick={() => setIsMenuOpen(false)}>Best Seller</Link></li>
              </ul>
            </div>

            {/* 3. Links Section: Apparel */}
            <div className="flex flex-col gap-3 md:gap-4">
              <h4 className="font-black text-xs uppercase text-zinc-400">Apparel</h4>
              <ul className="space-y-1.5 md:space-y-1 text-sm font-bold">
                <li><Link href="/products?category=t-shirts" onClick={() => setIsMenuOpen(false)}>T-Shirts</Link></li>
                <li><Link href="/products?category=shirts" onClick={() => setIsMenuOpen(false)}>Shirts</Link></li>
                <li><Link href="/products?category=pants" onClick={() => setIsMenuOpen(false)}>Pants</Link></li>
              </ul>
            </div>

            {/* 4. Links Section: Accessories */}
            <div className="flex flex-col gap-3 md:gap-4">
              <h4 className="font-black text-xs uppercase text-zinc-400">Accessories</h4>
              <ul className="space-y-1.5 md:space-y-1 text-sm font-bold">
                <li><Link href="/products?category=sunglasses" onClick={() => setIsMenuOpen(false)}>Sunglasses</Link></li>
                <li><Link href="/products?category=bags" onClick={() => setIsMenuOpen(false)}>Bags</Link></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}