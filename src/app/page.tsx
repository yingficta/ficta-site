"use client";

import { BottomNav } from "@/components/BottomNav";
import { Product } from "@/components/Product";
import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Logo in top left */}
      <div className="fixed top-8 left-8 z-40">
        <Link href="/" className="group block cursor-pointer">
          <img
            src="/images/ficta-logo.png"
            alt="Ficta"
            className="h-12 w-auto rounded-md shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Main Content */}
      <main>
        <Product />
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeView="product" />
    </div>
  );
}
