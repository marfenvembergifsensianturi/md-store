export default function Features() {
  const prods = [
    { img: "/Home2Product1.png", name: "DECONSTRUCTION SHIRT" },
    { img: "/Home2Product2.png", name: "DISTORTED SHIRT" },
    { img: "/Home2Product3.png", name: "MODERN O-NECK" },
    { img: "/Home2Product4.png", name: "OVERPRINT BLAZER" },
  ];
  return (
    <section className="max-w-[1400px] mx-auto px-8 py-20 grid grid-cols-4 gap-8">
      {prods.map((p, i) => (
        <div key={i}>
          <div className="aspect-[4/5] bg-zinc-200 border border-zinc-300">
            <img src={p.img} className="w-full h-full object-contain" />
          </div>
          <h3 className="mt-2 font-bold text-sm">{p.name}</h3>
        </div>
      ))}
    </section>
  );
}