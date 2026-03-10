"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const line1 = "Payment processors freeze accounts.";
const line2 = "Gateways get flagged. Chargebacks spike. Cash flow stops.";

export function ProblemSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const chars = el.querySelectorAll(".char");

    gsap.fromTo(
      chars,
      { opacity: 0.2},
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 40%",
          scrub: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="py-14 sm:py-20 xl:py-24 px-4 bg-white relative z-20" id="about">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.div
          variants={fadeUpVariant}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-sm font-medium text-slate-600 mb-6 sm:mb-8 mx-auto"
        >
          <span className="w-2 h-2 rounded-full bg-[#004EFF] animate-pulse"></span>
          The Problem
        </motion.div>

        <h2
          ref={headingRef}
          className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold mb-6 sm:mb-8 tracking-tight text-slate-900"
        >
          {line1.split(" ").map((word, i) => (
            <span key={`l1-${i}`} className="char inline-block mr-[0.25em]">{word}</span>
          ))}
          <br className="hidden sm:block" />
          <span className="text-slate-900">
            {line2.split(" ").map((word, i) => (
              <span key={`l2-${i}`} className="char inline-block mr-[0.25em]">{word}</span>
            ))}
          </span>
        </h2>

        <motion.p variants={fadeUpVariant} className="text-base sm:text-lg xl:text-xl text-slate-600 leading-relaxed mb-10 sm:mb-12 px-2 sm:px-0">
          Most merchants don&apos;t lose because of bad products, they lose because their payment
          infrastructure collapses.{" "}
          <span className="text-[#004EFF] font-semibold">
            CheckoutChimp ensures that never happens.
          </span>
        </motion.p>
      </motion.div>
    </section>
  );
}
