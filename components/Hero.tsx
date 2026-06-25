export default function Hero() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 md:pt-10 pb-12 md:pb-16">
      {/* Container utama: 1 kolom di mobile, 12 kolom di desktop */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center md:items-end">
        
        {/* Wrapper Konten: mengambil full-width di mobile, col-span-9 di desktop */}
        <div className="col-span-1 md:col-span-9 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-9 gap-4 md:gap-6 items-end">
          
          {/* Teks NEW: Font mengecil di mobile (text-5xl) agar tidak tumpah, naik ke text-8xl di desktop */}
          <div className="sm:col-span-1 md:col-span-3">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-center sm:text-left">
              NEW
            </h1>
          </div>
          
          {/* Gambar Hero 1 */}
          <div className="sm:col-span-1 md:col-span-3 aspect-[3/4] bg-zinc-200 border border-zinc-300">
            <img src="/Home1.png" alt="New Collection 1" className="w-full h-full object-contain" />
          </div>
          
          {/* Gambar Hero 2 */}
          <div className="sm:col-span-1 md:col-span-3 aspect-[3/4] bg-zinc-200 border border-zinc-300">
            <img src="/Home2.png" alt="New Collection 2" className="w-full h-full object-contain" />
          </div>

        </div>
      </div>
    </section>
  );
}