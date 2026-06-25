export default function Hero() {
  return (
    <section className="max-w-[1400px] mx-auto px-8 pt-10 pb-16">
      <div className="grid grid-cols-12 gap-8 items-end">
        <div className="col-span-9 grid grid-cols-9 gap-6 items-end">
          <div className="col-span-3"><h1 className="text-8xl font-black uppercase">NEW</h1></div>
          <div className="col-span-3 aspect-[3/4] bg-zinc-200"><img src="/Home1.png" className="w-full h-full object-contain" /></div>
          <div className="col-span-3 aspect-[3/4] bg-zinc-200"><img src="/Home2.png" className="w-full h-full object-contain" /></div>
        </div>
      </div>
    </section>
  );
}