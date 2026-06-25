export default function Features() {
  const prods = [
    { img: "/kemeja.jpg", name: "DECONSTRUCTION SHIRT" },
    { img: "/kemeja2.jpg", name: "DISTORTED SHIRT" },
    { img: "/kemeja3.jpg", name: "MODERN O-NECK" },
    { img: "/blazer.jpg", name: "OVERPRINT BLAZER" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
      {prods.map((p, i) => (
        <div key={i} className="group cursor-pointer">
          <div className="aspect-[4/5] bg-zinc-100 border border-zinc-200 overflow-hidden relative shadow-sm group-hover:border-amber-700/40 transition-colors duration-300">
            <img 
              src={p.img} 
              alt={p.name} 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
            />
          </div>
          <h3 className="mt-3 font-black text-xs md:text-sm uppercase tracking-tight text-zinc-900 line-clamp-2 transition-colors group-hover:text-amber-700">
            {p.name}
          </h3>
        </div>
      ))}
    </div>
  );
}