"use client";
import { useState, useEffect } from "react"; 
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
  const [selectedSize, setSelectedSize] = useState(""); 
  const [showToast, setShowToast] = useState(false);

  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (product?.availableSize) {
      setSelectedSize(product.availableSize);
    }
  }, [product]);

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

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 md:py-16">
        <BackButton />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="flex flex-col-reverse sm:flex-row gap-4">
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
            <div className="flex-1 aspect-[3/4] bg-zinc-200 border border-zinc-300 relative overflow-hidden">
              <img src={images[activeImage]} alt={product.name} className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-black uppercase mb-2 tracking-tight">{product.name}</h1>
            <p className="text-xl md:text-2xl font-mono font-bold mb-6 text-zinc-900">Rp {product.price.toLocaleString('id-ID')}</p>
            
            <div className="space-y-4 md:space-y-6 border-y border-zinc-300 py-6 md:py-8 mb-6 md:mb-8 bg-zinc-50 px-5 border shadow-inner">
              <p className="text-xs md:text-sm text-zinc-600 font-medium">Koleksi Thrifting (One-Off-One System)</p>
              <div className="flex items-center gap-6">
                <span className="font-black text-xs md:text-sm uppercase tracking-wider text-zinc-500">
                  UKURAN TERSEDIA:
                </span>
                <div 
                  className="w-16 h-12 flex items-center justify-center border-2 border-black bg-black text-white font-mono font-black text-lg md:text-xl shadow-md"
                >
                  {product.availableSize}
                </div>
              </div>
            </div>
            
            <button 
              onClick={handleAddToCart} 
              className="w-full bg-black text-white py-4 font-black uppercase tracking-widest text-xs md:text-sm hover:bg-zinc-800 transition-colors shadow-lg active:scale-[0.98]"
            >
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}