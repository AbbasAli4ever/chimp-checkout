"use client";

import {
  CheckCircle,
  BarChart,
  AlertTriangle,
  RefreshCw,
  Server,
  Sliders,
  Globe,
} from "lucide-react";
import { motion } from "motion/react";

export function WhyUsSection() {
  return (
    <section className="py-14 sm:py-20 xl:py-24 px-4 lg:px-8 xl:px-4 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-8 xl:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold mb-4 sm:mb-6 text-slate-900">
            Why CheckoutChimp Is Different
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-4 sm:mb-6 leading-relaxed">
            Most payment protection services react.{" "}
            <span className="text-[#004EFF] font-semibold">We predict.</span>
          </p>
          <p className="text-base sm:text-lg text-slate-600 mb-4 sm:mb-6 leading-relaxed">
            We build proactive systems that prevent processor shutdowns before they happen. We
            don&apos;t just protect accounts, we protect your growth.
          </p>
          <ul className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
            {[
              "Reduced account bans",
              "Higher approval rates",
              "Lower chargebacks",
              "Stable global processing",
              "Predictable monthly cash flow",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3 text-slate-700 font-medium text-sm sm:text-base"
              >
                <CheckCircle className="w-5 h-5 text-[#004EFF] shrink-0" />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="p-6 sm:p-8 xl:p-10 rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-900">Who We&apos;re Built For</h3>
          <div className="space-y-3 sm:space-y-4">
            {[
              "Scaling e-commerce brands",
              "High-risk verticals",
              "Subscription businesses",
              "Multi-store operators",
              "Agencies managing merchant portfolios",
            ].map((target, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                {
                  [
                    <BarChart key="0" className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF] shrink-0" />,
                    <AlertTriangle key="1" className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF] shrink-0" />,
                    <RefreshCw key="2" className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF] shrink-0" />,
                    <Server key="3" className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF] shrink-0" />,
                    <Sliders key="4" className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF] shrink-0" />,
                  ][i] || <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF] shrink-0" />
                }
                <span className="font-medium text-slate-700 text-sm sm:text-base">{target}</span>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 sm:mt-8 text-sm text-slate-500 italic">
            If payment stability matters to you, we&apos;re built for you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
