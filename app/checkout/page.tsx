"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { getCartTotal } = useCart();
  const [formData, setFormData] = useState({ name: "", address: "", phone: "" });
  const [showQRModal, setShowQRModal] = useState(false);

  const total = getCartTotal();

  const handleOpenPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!total || total <= 0) {
      alert("Keranjang belanja masih kosong!");
      return;
    }
    setShowQRModal(true);
  };

  const handleConfirmPayment = () => {
    setShowQRModal(false);
    router.push("/success");
  };

  return (
    <main className="min-h-screen bg-[#EFEFEF] pb-20 relative antialiased">
      <Navbar />
      <div className="max-w-[600px] mx-auto px-4 md:px-8 py-8 md:py-16">
        <h1 className="text-2xl md:text-3xl font-black uppercase mb-6 md:mb-8 text-center sm:text-left">
          Shipping Details
        </h1>
        
        <form onSubmit={handleOpenPayment} className="space-y-6 bg-white p-6 md:p-8 border border-zinc-300 shadow-sm">
          <div>
            <label className="block text-[10px] font-black uppercase mb-2 text-zinc-500">Full Name</label>
            <input 
              required 
              className="w-full bg-zinc-100 p-4 text-sm outline-none border border-transparent focus:border-black transition-colors" 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase mb-2 text-zinc-500">Shipping Address</label>
            <textarea 
              required 
              className="w-full bg-zinc-100 p-4 text-sm outline-none h-24 border border-transparent focus:border-black transition-colors resize-none" 
              onChange={(e) => setFormData({...formData, address: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase mb-2 text-zinc-500">Phone Number (WhatsApp)</label>
            <input 
              required 
              type="tel" 
              className="w-full bg-zinc-100 p-4 text-sm outline-none border border-transparent focus:border-black transition-colors" 
              onChange={(e) => setFormData({...formData, phone: e.target.value})} 
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-black text-white py-4 font-black uppercase tracking-widest text-xs hover:bg-zinc-800 transition-colors"
          >
            Continue to Payment
          </button>
        </form>
      </div>

      {showQRModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] px-4 backdrop-blur-sm">
          <div className="bg-white p-6 md:p-8 border-2 border-black max-w-[360px] w-full text-center shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h2 className="text-lg md:text-xl font-black uppercase mb-1">Pembayaran QRIS</h2>
            <p className="text-xs font-mono text-zinc-500 mb-5">
              Total Tagihan: <span className="text-black font-black">Rp {total.toLocaleString('id-ID')}</span>
            </p>
          
            <div className="w-48 h-48 md:w-64 md:h-64 mx-auto border border-zinc-300 bg-white flex items-center justify-center p-2 mb-5">
              <img 
                src="/qris-code.jpeg" 
                alt="QRIS Barcode" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                  const parent = (e.target as HTMLElement).parentElement;
                  if (parent) parent.innerHTML = "<span class='text-[10px] font-mono p-4 text-zinc-400 uppercase'>Taruh file qris-code.jpeg kamu di folder /public</span>";
                }}
              />
            </div>

            <p className="text-[9px] md:text-[10px] text-zinc-400 font-mono mb-4 uppercase leading-relaxed">
              Silahkan scan menggunakan aplikasi e-wallet atau bank transfer kamu.
            </p>

            {/* INTEGRASI 2 ADMIN DI MODAL CHECKOUT */}
            <div className="mb-5 border-t border-b border-dashed border-zinc-300 py-3 text-left">
              <p className="text-[9px] font-black uppercase text-zinc-500 mb-2 tracking-wide text-center">Kirim Bukti Transfer / Kendala Ke:</p>
              <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                <a 
                  href={`https://wa.me/6281221633102?text=Halo%20Admin%201,%20saya%20mau%20konfirmasi%20pembayaran%20MD%20STORE%20atas%20nama%20${encodeURIComponent(formData.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-black bg-zinc-50 hover:bg-black hover:text-white p-2.5 font-bold text-center block uppercase tracking-tight transition-colors"
                >
                  💬 Admin 1
                </a>
                <a 
                  href={`https://wa.me/6281294482418?text=Halo%20Admin%202,%20saya%20mau%20konfirmasi%20pembayaran%20MD%20STORE%20atas%20nama%20${encodeURIComponent(formData.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-black bg-zinc-50 hover:bg-black hover:text-white p-2.5 font-bold text-center block uppercase tracking-tight transition-colors"
                >
                  💬 Admin 2
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <button 
                onClick={handleConfirmPayment}
                className="w-full bg-black text-white py-3 text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors"
              >
                Saya Sudah Bayar
              </button>
              <button 
                onClick={() => setShowQRModal(false)}
                className="w-full bg-zinc-100 text-zinc-500 py-3 text-xs font-black uppercase tracking-widest hover:bg-zinc-200 hover:text-black transition-colors"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}