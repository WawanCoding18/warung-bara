"use client"

import { useState } from "react"
import { scrollToSection } from "@/lib/scroll"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-[#2C1A0E] text-[#F5ECD7] px-6 py-4">
      
      <div className="flex justify-between items-center">
        <h1 className="tracking-widest">BARA</h1>

        {/* Hamburger Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          {open ? "X":  "☰"}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="mt-4 flex flex-col gap-3 text-[#C9B99A]">
    
        <button
    onClick={() => scrollToSection("about")}
    className="text-left"
  >
    About
  </button>

  <button
    onClick={() => scrollToSection("menu")}
    className="text-left"
  >
    Menu
  </button>

  <button
    onClick={() => scrollToSection("testimonials")}
    className="text-left"
  >
    Testimoni
  </button>

  <button
    onClick={() => scrollToSection("lokasi")}
    className="text-left"
  >
    Lokasi
  </button>

  {/* 🔥 PESAN SEKARANG */}
  <a
    href="https://wa.me/6281234567890"
    target="_blank"
    className="mt-3 bg-[#C17D3C] text-white text-center py-2 rounded-md"
  >
    Pesan Sekarang
  </a>


        </div>
      )}

    </nav>
  )
}