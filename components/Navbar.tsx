"use client";

import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import Image from "next/image";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="pt-6 px-4 md:px-8 fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto">
        <nav className="flex items-center justify-between px-6 py-3 bg-white/60 backdrop-blur-md border border-slate-200 shadow-sm rounded-full w-full">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Image src="/images/favicon.svg" alt="CheckoutChimp" width={32} height={32} />
            <span className="font-semibold text-lg tracking-tight text-slate-900">
              CheckoutChimp
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            <button onClick={() => scrollTo("features")} className="hover:text-[#004EFF] transition-colors">Features</button>
            <button onClick={() => scrollTo("services")} className="hover:text-[#004EFF] transition-colors">Services</button>
            <button onClick={() => scrollTo("pricing")} className="hover:text-[#004EFF] transition-colors">Pricing</button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-600 hover:text-[#004EFF] transition-colors">
              Help Center
            </button>
            <button className="px-5 py-2 text-sm font-semibold border border-[#004EFF] text-[#004EFF] rounded-full hover:bg-[#004EFF] hover:text-white transition-all">
              Contact Sales
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-700"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-2 mx-0 bg-white/90 backdrop-blur-md border border-slate-200 shadow-lg rounded-3xl px-6 py-5 flex flex-col gap-4 lg:hidden"
            >
              <button
                className="text-sm font-medium text-slate-700 hover:text-[#004EFF] transition-colors text-left"
                onClick={() => { scrollTo("features"); setMenuOpen(false); }}
              >
                Features
              </button>
              <button
                className="text-sm font-medium text-slate-700 hover:text-[#004EFF] transition-colors text-left"
                onClick={() => { scrollTo("services"); setMenuOpen(false); }}
              >
                Services
              </button>
              <button
                className="text-sm font-medium text-slate-700 hover:text-[#004EFF] transition-colors text-left"
                onClick={() => { scrollTo("pricing"); setMenuOpen(false); }}
              >
                Pricing
              </button>
              <hr className="border-slate-200" />
              <button className="text-sm font-medium text-slate-600 hover:text-[#004EFF] transition-colors text-left">
                Help Center
              </button>
              <button className="px-5 py-2.5 text-sm font-semibold bg-[#004EFF] text-white rounded-full hover:bg-blue-700 transition-all text-center">
                Contact Sales
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
