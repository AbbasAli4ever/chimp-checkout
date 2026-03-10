"use client";

import { Shield, Globe, Server, BarChart, Lock, Settings } from "lucide-react";
import { motion, type Variants } from "motion/react";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const features = [
  {
    title: "Gateway Shield Technology",
    desc: "Create powerful protection layers around each processor. If one fails, traffic automatically reroutes. No downtime. No panic.",
    icon: Shield,
  },
  {
    title: "Multi-Processor Support",
    desc: "Integrate with Stripe, PayPal, Square, Authorize.net, Adyen, and more. Scale globally without being dependent on one provider.",
    icon: Globe,
  },
  {
    title: "Dedicated Infrastructure",
    desc: "Isolated, high-performance servers ensure low latency, stable routing, clean compliance separation, and maximum reliability.",
    icon: Server,
  },
  {
    title: "Approval Rate Optimization",
    desc: "Our intelligent routing system increases approval rates by smart traffic distribution, geo-based routing, and BIN optimization.",
    icon: BarChart,
  },
  {
    title: "Enterprise-Grade Security",
    desc: "Fully PCI-DSS compliant infrastructure. Encrypted transactions and advanced fraud detection layers keep your data protected.",
    icon: Lock,
  },
  {
    title: "Management Dashboard",
    desc: "Control thousands of gateways from one interface. Real-time analytics, instant gateway control, and bulk shield management.",
    icon: Settings,
  },
];

export function FeaturesSection() {
  return (
    <section className="py-14 sm:py-20 xl:py-24 px-4 bg-white relative z-20" id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-8 sm:mb-12 xl:mb-16"
        >
          <motion.div
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 shadow-sm text-sm font-medium text-slate-600 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#004EFF] animate-pulse"></span>
            Core Features
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold mb-4 tracking-tight text-slate-900"
          >
            Built for scale and stability
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-2 sm:px-0">
            Everything you need to run your payment infrastructure smoothly without interruptions.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 xl:gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-[#004EFF]/30 hover:shadow-md transition-all group"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-4 sm:mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#004EFF]" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
