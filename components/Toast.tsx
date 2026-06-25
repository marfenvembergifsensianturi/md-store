"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ message, isVisible }: { message: string; isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 right-8 bg-black text-white px-6 py-4 font-black uppercase tracking-widest z-[100] shadow-2xl"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}