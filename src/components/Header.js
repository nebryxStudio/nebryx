"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  // lock body scroll when menu open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close on escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // click outside (panel) to close
  useEffect(() => {
    const onClick = (e) => {
      if (!open) return;
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("pointerdown", onClick);
    return () => window.removeEventListener("pointerdown", onClick);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/6">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-b from-[#2a0055] to-[#7b1cff] flex items-center justify-center text-sm font-extrabold text-white">Nx</div>
          <span className="text-sm font-semibold tracking-wider text-purple-200">NEBRYX</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <Link href="/services" className="hover:text-purple-300 transition">Services</Link>
          <Link href="/portfolio" className="hover:text-purple-300 transition">Portfolio</Link>
          <Link href="/about" className="hover:text-purple-300 transition">About</Link>
          <Link
            href="/contact"
            className="px-3 py-1 border border-white/6 rounded-lg hover:bg-white/5 transition"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden text-slate-300 text-2xl"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Overlay (always in DOM) */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        {/* dim background */}
        <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />

        {/* Slide-down panel */}
        <div
          ref={panelRef}
          className={`absolute top-0 left-0 right-0 mx-0 transform transition-all duration-350 ease-[cubic-bezier(0.2,0.9,0.2,1)]
            ${open ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"}
            md:bg-black/80  bg-[#030106] backdrop-blur-xl border-b border-white/10 rounded-b-3xl p-6`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-b from-[#2a0055] to-[#7b1cff] flex items-center justify-center text-sm font-extrabold text-white">Nx</div>
              <span className="text-sm font-semibold tracking-wider text-purple-200">NEBRYX</span>
            </div>

            <button
              aria-label="Close menu"
              className="text-slate-300 text-xl"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-5 text-lg text-slate-200">
            <Link href="/" onClick={() => setOpen(false)} className="hover:text-purple-300 transition">Home</Link>
            <Link href="/services" onClick={() => setOpen(false)} className="hover:text-purple-300 transition">Services</Link>
            <Link href="/portfolio" onClick={() => setOpen(false)} className="hover:text-purple-300 transition">Portfolio</Link>
            <Link href="/about" onClick={() => setOpen(false)} className="hover:text-purple-300 transition">About</Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="px-3 py-2 border border-white/5 rounded-lg hover:bg-white/5 transition text-purple-200">Contact</Link>
          </nav>
        </div>
      </div>

      {/* Small CSS tweak for a smoother transform duration (no external CSS file needed) */}
      <style jsx>{`
        .duration-350 { transition-duration: 350ms; }
      `}</style>
    </header>
  );
}
