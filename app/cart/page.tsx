"use client";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();
  const router = useRouter();

  const subtotal = cartItems.reduce((acc: number, item: any) => acc + item.price, 0);

  return (
    <motion.main 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#EFEFEF] antialiased"
    >
      <Navbar />
      <div className="max-w-[1200px] mx-auto px-8 py-16">
        <h1 className="text-4xl font-black uppercase mb-12">Shopping Bag ({cartItems.length})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Bagian Daftar Produk */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="border border-zinc-300 p-12 text-center text-zinc-500 font-mono bg-white">
                YOUR BAG IS EMPTY.
              </div>
            ) : (
              cartItems.map((item: any, i: number) => (
                <div key={i} className="border border-zinc-300 p-4 bg-white flex items-center gap-6">
                  <img src={item.img} className="w-20 h-20 object-cover bg-zinc-100" />
                  <div className="flex-1">
                    <h3 className="font-black uppercase text-sm">{item.name}</h3>
                    <p className="font-mono text-xs text-zinc-500">Size: {item.size}</p>
                    <p className="font-mono text-sm font-bold mt-1">Rp {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(i)} 
                    className="text-xs font-bold text-red-600 underline hover:text-red-800"
                  >
                    REMOVE
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Bagian Ringkasan Pesanan */}
          <div className="bg-white border-2 border-black p-8 h-fit">
            <h2 className="text-xl font-black uppercase mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8 text-sm font-mono">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t border-black pt-4 flex justify-between font-black">
                <span>Total</span>
                <span>Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
            </div>
            
            <button 
              onClick={() => cartItems.length > 0 && router.push("/checkout")}
              disabled={cartItems.length === 0}
              className={`w-full py-4 font-black uppercase tracking-widest transition-colors ${
                cartItems.length > 0 
                  ? "bg-black text-white hover:bg-zinc-800" 
                  : "bg-zinc-300 text-zinc-500 cursor-not-allowed"
              }`}
            >
              {cartItems.length > 0 ? "Checkout Now" : "Bag Empty"}
            </button>
          </div>
        </div>
      </div>
    </motion.main>
  );
}