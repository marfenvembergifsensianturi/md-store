"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Toast from "@/components/Toast";
import BackButton from "@/components/BackButton"; // Pastikan sudah buat file ini

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("S"); 
  const [showToast, setShowToast] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) return <div className="p-20 text-center font-black">PRODUCT NOT FOUND</div>;

  const images = [product.img, "/Product2.png", "/Product3.png"];

  const handleAddToCart = () => {
    addToCart({ ...product, size: selectedSize });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <main className="min-h-screen bg-[#EFEFEF] antialiased">
      <Navbar />
      <Toast message="PRODUCT ADDED TO BAG" isVisible={showToast} />

      <div className="max-w-[1200px] mx-auto px-8 py-16">
        <BackButton /> {/* Tombol Kembali Terpasang */}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex gap-4">
            <div className="flex flex-col gap-4">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`w-20 h-20 border border-zinc-300 ${activeImage === i ? "border-black" : ""}`}>
                  <img src={img} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
            <div className="flex-1 aspect-[3/4] bg-zinc-200 border border-zinc-300">
              <img src={images[activeImage]} className="w-full h-full object-contain" />
            </div>
          </div>

          <div className="flex flex-col">
            <h1 className="text-4xl font-black uppercase mb-2">{product.name}</h1>
            <p className="text-2xl font-mono font-bold mb-6">Rp {product.price.toLocaleString('id-ID')}</p>
            <div className="space-y-6 border-y border-zinc-300 py-8 mb-8">
              <p className="text-sm text-zinc-600">Koleksi premium. Pilih ukuranmu:</p>
              <div className="flex gap-4">
                {['S', 'M', 'L', 'XL'].map(size => (
                  <button 
                    key={size} 
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border font-bold transition-all ${selectedSize === size ? "bg-black text-white" : "border-zinc-300 hover:bg-black hover:text-white"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              onClick={handleAddToCart} 
              className="w-full bg-black text-white py-4 font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors"
            >
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}