"use client";

import { Shield } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-6 sm:py-8 px-4 border-t border-slate-200 bg-white text-center text-slate-500 text-xs sm:text-sm"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2 text-slate-900 font-semibold text-sm sm:text-base">
          <div className="w-6 h-6 rounded-full bg-[#004EFF] flex items-center justify-center p-0.5">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <Shield className="w-3 h-3 text-[#004EFF]" />
            </div>
          </div>
          CheckoutChimp
        </div>
        <p>© {new Date().getFullYear()} CheckoutChimp. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-[#004EFF] transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-[#004EFF] transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-[#004EFF] transition-colors">
            Contact
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
