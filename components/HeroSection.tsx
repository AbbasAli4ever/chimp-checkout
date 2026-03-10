"use client";

import { Shield } from "lucide-react";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { RotatingLogoCircle } from "./RotatingLogoCircle";
import { AnimatedCounter } from "./AnimatedCounter";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const translateY = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <section className="relative pt-28 sm:pt-32 pb-0 px-4 flex flex-col items-center justify-center min-h-[90vh] text-center z-10">
      {/* Left Background Concentric Circles */}
      <div className="absolute top-[30%] -left-30 xl:-left-4 -translate-y-1/2 w-0 h-0 pointer-events-none -z-10 hidden lg:block">
        <RotatingLogoCircle diameter={400} duration={40} items={[]} />
        <RotatingLogoCircle
          diameter={700}
          duration={50}
          reverse={true}
          items={[
            {
              label: "Stripe",
              icon: (
                <Image src="/images/stripe.png" alt="Stripe" width={40} height={40} className="object-contain" />
              ),
              angle: 45,
            },
            {
              label: "PayPal",
              icon: (
                <Image src="/images/paypal.png" alt="PayPal" width={40} height={40} className="object-contain" />
              ),
              angle: 225,
            },
          ]}
        />
        <RotatingLogoCircle
          diameter={1000}
          duration={60}
          items={[
            {
              label: "Square",
              icon: (
                <Image src="/images/square.png" alt="Square" width={40} height={40} className="object-contain" />
              ),
              angle: 0,
            },
            {
              label: "Klarna",
              icon: (
                <Image src="/images/klarna.png" alt="Klarna" width={40} height={40} className="object-contain" />
              ),
              angle: 180,
            },
          ]}
        />
      </div>

      {/* Right Background Concentric Circles */}
      <div className="absolute top-[30%] -right-30 xl:-right-4 -translate-y-1/2 w-0 h-0 pointer-events-none -z-10 hidden lg:block">
        <RotatingLogoCircle diameter={400} duration={40} items={[]} />
        <RotatingLogoCircle
          diameter={700}
          duration={50}
          items={[
            {
              label: "Payoneer",
              icon: (
                <Image src="/images/payoneer.png" alt="Payoneer" width={40} height={40} className="object-contain" />
              ),
              angle: 135,
            },
            {
              label: "Airwallex",
              icon: (
                <Image src="/images/airwallex.png" alt="Airwallex" width={40} height={40} className="object-contain" />
              ),
              angle: 315,
            },
          ]}
        />
        <RotatingLogoCircle
          diameter={1000}
          duration={60}
          reverse={true}
          items={[
            {
              label: "Shopify",
              icon: (
                <Image src="/images/shopify.png" alt="Shopify" width={40} height={40} className="object-contain" />
              ),
              angle: 90,
            },
            {
              label: "Adyen",
              icon: (
                <Image src="/images/adyen.png" alt="Adyen" width={40} height={40} className="object-contain" />
              ),
              angle: 270,
            },
          ]}
        />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="flex flex-col items-center"
      >
        <motion.div
          variants={fadeUpVariant}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#004EFF] shadow-sm text-sm font-medium text-[#004EFF] mb-8"
          style={{ background: "rgba(0, 78, 255, 0.1)" }}
        >
          <Shield className="w-4 h-4 text-[#004EFF]" />
          Payment Protection Software
        </motion.div>

        <motion.h1
          variants={fadeUpVariant}
          className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl leading-[1.1] font-bold tracking-tighter text-slate-900 mb-6 max-w-5xl mx-auto drop-shadow-md"
        >
          <span className="text-[#004EFF]">Protect. Optimize. Scale.</span>
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          Your Payment Gateways. <br className="hidden sm:block"/>Without the Risk.
        </motion.h1>

        <motion.p
          variants={fadeUpVariant}
          className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6 px-2 sm:px-0"
        >
          CheckoutChimp safeguards your payment processors, maximizes approval rates, and keeps
          your e-commerce cash flow stable, even in high-risk industries.
        </motion.p>

        <motion.div
          variants={fadeUpVariant}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-4 w-full sm:w-auto"
        >
          <button className="w-full sm:w-auto px-8 py-3.5 bg-[#004EFF] text-white font-semibold rounded-full hover:bg-blue-700 transition-colors shadow-[0_0_20px_rgba(0,78,255,0.4)] flex items-center justify-center gap-2">
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 border border-[#004EFF] text-[#004EFF] font-semibold rounded-full hover:bg-blue-50 transition-colors bg-white">
            Book a Strategy Call
          </button>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          className="flex flex-row items-center gap-2 sm:gap-3 text-slate-600 font-medium bg-white px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-slate-200 shadow-sm mt-3 sm:mt-10 text-xs sm:text-base"
        >
          <Shield className="w-5 h-5 text-[#004EFF] shrink-0" />
          <span>1,500+ Merchants Protected</span>
          <span className="hidden sm:block text-slate-300 mx-1">|</span>
          <span className="hidden sm:block font-bold text-slate-900">$450M+ Processed Annually</span>
        </motion.div>
      </motion.div>

      {/* Dashboard Image Mockup */}
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        className="w-full max-w-6xl mx-auto mt-8 sm:mt-10 relative px-2 sm:px-4"
        style={{ perspective: "2000px" }}
      >
        <motion.div
          className="relative w-full mx-auto"
          style={{
            rotateX: rotateX,
            y: translateY,
            scale: scale,
            transformStyle: "preserve-3d",
          }}
        >
          <Image
            src="/images/dashboard.png"
            alt="CheckoutChimp Dashboard Mockup"
            width={1200}
            height={800}
            className="w-full object-contain drop-shadow-[0_20px_50px_rgba(0,78,255,0.15)]"
            priority
          />
        </motion.div>
      </motion.div>

      {/* Trust Stats */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="w-full max-w-7xl mx-auto mt-16 sm:mt-24 md:mt-32 mb-12 sm:mb-16 grid grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8 text-center px-0 sm:px-4"
      >
        {[
          { value: 1500, prefix: "", suffix: "+", label: "Merchants Protected" },
          { value: 18000, prefix: "", suffix: "+", label: "Payment Accounts Managed" },
          { value: 450, prefix: "$", suffix: "M+", label: "Processed Annually" },
          { value: 6, prefix: "", suffix: "+", label: "Years Of Payment Optimization Experience" },
        ].map((stat, idx) => (
          <motion.div key={idx} variants={fadeUpVariant} className="flex flex-col items-center">
            <span className="text-3xl md:text-5xl font-black text-[#004EFF] mb-3">
              <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </span>
            <span className="text-sm md:text-base text-slate-600 font-medium max-w-[200px] mx-auto leading-tight">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
