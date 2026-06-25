"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Toast from "@/components/Toast";
import BackButton from "@/components/BackButton";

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

      {/* Perubahan padding: px-4 di mobile */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-16">
        <BackButton />
        
        {/* Perubahan Layout: 1 kolom di mobile, 2 kolom di desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          
          {/* Sisi Gambar: flex-col-reverse agar list pilihan thumbnail berada di bawah gambar utama saat mobile */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            {/* Pilihan Thumbnail: horizontal scroll di mobile, vertikal di desktop */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0 scrollbar-none justify-center sm:justify-start">
              {images.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImage(i)} 
                  className={`w-16 h-16 md:w-20 md:h-20 border shrink-0 bg-white transition-colors ${activeImage === i ? "border-black border-2" : "border-zinc-300"}`}
                >
                  <img src={img} alt={`preview ${i}`} className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
            {/* Gambar Utama */}
            <div className="flex-1 aspect-[3/4] bg-zinc-200 border border-zinc-300 relative overflow-hidden">
              <img src={images[activeImage]} alt={product.name} className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Sisi Detail Teks */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-black uppercase mb-2 tracking-tight">{product.name}</h1>
            <p className="text-xl md:text-2xl font-mono font-bold mb-6 text-zinc-900">Rp {product.price.toLocaleString('id-ID')}</p>
            
            <div className="space-y-4 md:space-y-6 border-y border-zinc-300 py-6 md:py-8 mb-6 md:mb-8">
              <p className="text-xs md:text-sm text-zinc-600 font-medium">Koleksi premium. Pilih ukuranmu:</p>
              <div className="flex flex-wrap gap-3">
                {['S', 'M', 'L', 'XL'].map(size => (
                  <button 
                    key={size} 
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border font-mono font-bold text-xs md:text-sm transition-all ${selectedSize === size ? "bg-black text-white" : "border-zinc-300 bg-white hover:bg-black hover:text-white"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              onClick={handleAddToCart} 
              className="w-full bg-black text-white py-4 font-black uppercase tracking-widest text-xs md:text-sm hover:bg-zinc-800 transition-colors shadow-md"
            >
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}