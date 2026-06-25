"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CompanyStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: "Orders Fulfilled", value: "10K+" },
    { label: "Happy Customers", value: "8K+" },
    { label: "Local Partners", value: "50+" },
    { label: "Years Experience", value: "5+" },
  ];

  return (
    <section ref={ref} className="bg-white py-20 px-8 border-b border-zinc-200">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Profil Perusahaan */}
        <div>
          <h2 className="text-sm font-black uppercase text-zinc-500 mb-4 tracking-widest">Our Profile</h2>
          <h3 className="text-4xl font-black uppercase mb-6 leading-tight">Mendefinisikan Ulang <br /> Fashion Lokal Modern.</h3>
          <p className="text-zinc-600 text-sm leading-relaxed mb-6">
            MD STORE berdedikasi untuk menghadirkan kualitas produk fashion terbaik dengan sentuhan desain kontemporer. 
            Kami menghubungkan kreator lokal dengan komunitas fashion di seluruh Indonesia, memastikan setiap produk 
            yang dikirimkan membawa kebahagiaan dan kepuasan maksimal bagi pelanggan kami.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-8">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="border-l-2 border-black pl-6"
            >
              <h4 className="text-3xl font-black">{stat.value}</h4>
              <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}