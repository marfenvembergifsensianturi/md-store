export default function Features() {
  const prods = [
    { img: "/Home2Product1.png", name: "DECONSTRUCTION SHIRT" },
    { img: "/Home2Product2.png", name: "DISTORTED SHIRT" },
    { img: "/Home2Product3.png", name: "MODERN O-NECK" },
    { img: "/Home2Product4.png", name: "OVERPRINT BLAZER" },
  ];

  return (
    // Perubahan: px-4 di mobile, grid-cols-2 untuk layar HP, md:grid-cols-4 untuk desktop
    <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
      {prods.map((p, i) => (
        <div key={i} className="group cursor-pointer">
          {/* Container Gambar */}
          <div className="aspect-[4/5] bg-zinc-200 border border-zinc-300 overflow-hidden relative">
            <img 
              src={p.img} 
              alt={p.name} 
              className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-300" 
            />
          </div>
          
          {/* Teks Nama Produk: Ukuran disesuaikan agar pas di layar HP (text-xs ke sm) */}
          <h3 className="mt-3 font-black text-xs md:text-sm uppercase tracking-tight text-zinc-900 line-clamp-2">
            {p.name}
          </h3>
        </div>
      ))}
    </section>
  );
}