"use client";

import { CheckCircle } from "lucide-react";
import { motion, type Variants } from "motion/react";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const plans = [
  {
    name: "Starter",
    price: "$80",
    desc: "1 Shield • Protect up to 6+ gateways",
    features: [
      "Unlimited merchant websites",
      "Free integration",
      "Basic analytics dashboard",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: "$300",
    desc: "5 Shields • Protect up to 30+ gateways",
    popular: true,
    features: [
      "Dedicated server",
      "Advanced routing",
      "Free consulting",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    price: "$500",
    desc: "10 Shields • Protect up to 60 gateways",
    features: [
      "Dedicated infrastructure",
      "Named account manager",
      "Fraud optimization tuning",
      "Advanced analytics",
    ],
  },
  {
    name: "Business",
    price: "$675",
    desc: "15 Shields • Protect up to 90+ gateways",
    features: [
      "Unlimited merchant websites",
      "Free Integration",
      "Dedicated Server",
      "Free Consulting",
      "Powerful Management Tool+",
    ],
  },
];

export function PricingSection() {
  return (
    <section className="py-14 sm:py-20 xl:py-24 px-4 border-t border-slate-200 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-8 sm:mb-12 xl:mb-16"
        >
          <motion.h2
            variants={fadeUpVariant}
            className="text-2xl sm:text-3xl xl:text-4xl font-bold mb-3 sm:mb-4 text-slate-900"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-base sm:text-lg text-slate-600">
            Scale your protection as your business grows.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className={`relative p-6 sm:p-8 rounded-3xl border ${
                plan.popular
                  ? "border-[#004EFF] shadow-[0_0_30px_rgba(0,78,255,0.1)] bg-white"
                  : "border-slate-200 bg-slate-50"
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#004EFF] text-white text-xs font-bold rounded-full shadow-sm">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-slate-900">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-3xl sm:text-4xl font-black text-slate-900">{plan.price}</span>
                <span className="text-slate-500 text-sm sm:text-base">/month</span>
              </div>
              <p className="text-xs sm:text-sm text-[#004EFF] font-medium mb-4 sm:mb-6">{plan.desc}</p>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                    <CheckCircle className="w-4 h-4 text-[#004EFF] shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-2.5 sm:py-3 rounded-xl font-bold transition-colors text-sm sm:text-base ${
                  plan.popular
                    ? "bg-[#004EFF] text-white hover:bg-blue-700"
                    : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 sm:mt-8 text-center text-slate-500 text-xs sm:text-sm px-2 sm:px-0"
        >
          Need more? We also offer{" "}
          <span className="text-slate-900 font-medium">Business Plus</span> ($800/mo) and{" "}
          <span className="text-slate-900 font-medium">Enterprise Custom Plans</span>.
        </motion.div>
      </div>
    </section>
  );
}
