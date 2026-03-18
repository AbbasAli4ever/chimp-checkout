"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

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
        <Image src="/images/logo.svg" alt="CheckoutChimp" width={112} height={32} />
        <p>© {new Date().getFullYear()} CheckoutChimp. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-[#004EFF] transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-[#004EFF] transition-colors">
            Terms
          </Link>
          <a href="#" className="hover:text-[#004EFF] transition-colors">
            Contact
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
