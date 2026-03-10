"use client";

import { motion, type Variants } from "motion/react";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export function CTASection() {
  return (
    <section className="pt-14 pb-24 sm:pt-20 sm:pb-36 xl:pt-24 lg:pb-40 px-4 bg-linear-to-b from-white to-blue-50 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100/50 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <motion.h2 variants={fadeUpVariant} className="text-3xl sm:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 text-slate-900">
          Stop risking your revenue.
        </motion.h2>
        <motion.p variants={fadeUpVariant} className="text-base sm:text-lg xl:text-xl text-slate-600 mb-7 sm:mb-10 px-2 sm:px-0">
          Start protecting your payment ecosystem today.
        </motion.p>

        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-[#004EFF] text-white font-bold rounded-full hover:bg-blue-700 transition-colors text-base sm:text-lg shadow-[0_0_20px_rgba(0,78,255,0.4)]">
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-white border border-slate-200 text-slate-900 font-bold rounded-full hover:bg-slate-50 transition-colors text-base sm:text-lg backdrop-blur-sm shadow-sm">
            Talk to a Payment Expert
          </button>
        </motion.div>
      </motion.div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/check.svg" alt="Verified" className="absolute z-10 w-full left-1/2 -translate-x-1/2 max-w-5xl mt-10" />
    </section>
  );
}
