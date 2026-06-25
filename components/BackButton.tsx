"use client";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <button 
      onClick={() => router.back()} 
      className="text-xs font-bold uppercase underline hover:text-zinc-500 mb-8 block"
    >
      ← Go Back
    </button>
  );
}