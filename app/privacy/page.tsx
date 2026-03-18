"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Mail, Lock } from "lucide-react";

const sections = [
  {
    title: "What We Collect",
    intro: "We only collect what's necessary to run and improve the platform:",
    list: [
      "Account info — name, email, billing details",
      "Business data — websites, payment setup, gateway connections",
      "Technical data — IP address, browser, device, usage activity",
      "Transaction metadata — limited data needed for routing and optimization",
    ],
    outro: "We do not store full card details.",
  },
  {
    title: "Why We Collect It",
    intro: "We use your data to:",
    list: [
      "Run CheckoutChimp smoothly",
      "Optimize payment routing and approvals",
      "Detect fraud and reduce risk",
      "Improve performance and features",
      "Provide support when you need it",
    ],
    outro: null,
  },
  {
    title: "What We Don't Do",
    intro: null,
    list: [
      "We don't sell your data",
      "We don't store sensitive card information",
      "We don't access your business beyond what's required",
    ],
    outro: "Your data stays yours.",
  },
  {
    title: "Who We Share With",
    intro: "Only when necessary:",
    list: [
      "Payment processors (like Stripe, PayPal, etc.)",
      "Infrastructure providers (hosting, analytics, security)",
      "Legal authorities if required",
    ],
    outro: "We don't share data for marketing or resale.",
  },
  {
    title: "Security",
    intro: "We use modern security practices:",
    list: [
      "Encrypted data transmission",
      "Secure infrastructure",
      "Access controls",
      "Compliance-focused systems",
    ],
    outro: "That said, no system online is 100% risk-free.",
  },
  {
    title: "Data Retention",
    intro: "We keep data only as long as needed to:",
    list: [
      "Provide our services",
      "Meet legal requirements",
      "Resolve disputes",
    ],
    outro: "After that, it's deleted or anonymized.",
  },
  {
    title: "Your Rights",
    intro: "You can:",
    list: [
      "Request access to your data",
      "Ask for corrections",
      "Request deletion",
    ],
    outro: "Just contact us and we'll handle it.",
  },
  {
    title: "Cookies",
    intro: "We use cookies to:",
    list: [
      "Improve performance",
      "Understand usage",
      "Enhance your experience",
    ],
    outro: null,
  },
  {
    title: "Updates",
    intro: null,
    list: [],
    outro:
      "We may update this policy as we grow. If you keep using CheckoutChimp, you agree to the latest version.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Inter',sans-serif] selection:bg-[#004EFF] selection:text-white overflow-x-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-100/60 blur-[150px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-[30%] right-0 w-[500px] h-[500px] bg-sky-100/50 blur-[150px] rounded-full pointer-events-none translate-x-1/2" />

      {/* Navbar */}
      <header className="pt-6 px-4 md:px-8 fixed top-0 left-0 right-0 z-50">
        <nav className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/">
            <Image
              src="/images/logo.svg"
              alt="CheckoutChimp"
              width={120}
              height={34}
            />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#004EFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="pt-36 sm:pt-40 pb-12 sm:pb-16 px-4 text-center relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl mx-auto"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-medium text-slate-600 mb-6"
          >
            <Lock className="w-3.5 h-3.5 text-[#004EFF]" />
            Privacy
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Privacy Policy
          </motion.h1>
          <motion.p variants={fadeUp} className="text-base sm:text-lg text-slate-500">
            Last updated: March 18, 2026
          </motion.p>
        </motion.div>
      </section>

      {/* Content */}
      <main className="px-4 pb-20 sm:pb-28">
        <div className="max-w-3xl mx-auto">
          {/* Intro card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm mb-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-[#004EFF] to-sky-400 rounded-t-3xl" />
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              We take privacy seriously. This policy explains what we collect,
              why we collect it, and how we keep it safe. By using CheckoutChimp,
              you agree to this policy.
            </p>
          </motion.div>

          {/* Sections */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-4"
          >
            {sections.map((sec, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm group hover:border-blue-200 transition-colors relative overflow-hidden"
              >
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none translate-x-1/2 translate-y-1/2" />
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#004EFF] shrink-0" />
                  {sec.title}
                </h2>
                {sec.intro && (
                  <p className="text-slate-600 text-sm sm:text-base mb-3 leading-relaxed">
                    {sec.intro}
                  </p>
                )}
                {sec.list && sec.list.length > 0 && (
                  <ul className="space-y-2 mb-3">
                    {sec.list.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2.5 text-slate-600 text-sm sm:text-base"
                      >
                        <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#004EFF]" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.outro && (
                  <p className="text-slate-500 text-sm sm:text-base italic leading-relaxed">
                    {sec.outro}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Contact card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-6 bg-linear-to-br from-[#004EFF] to-sky-500 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Contact</h3>
                <p className="text-blue-100 text-sm sm:text-base mb-3">
                  Have questions about your privacy? Reach out to us.
                </p>
                <a
                  href="mailto:support@checkoutchimp.com"
                  className="inline-flex items-center gap-2 bg-white text-[#004EFF] font-semibold text-sm px-4 py-2 rounded-full hover:bg-blue-50 transition-colors"
                >
                  support@checkoutchimp.com
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-slate-200 bg-white text-center text-slate-500 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <Image
            src="/images/logo.svg"
            alt="CheckoutChimp"
            width={112}
            height={32}
          />
          <p>© {new Date().getFullYear()} CheckoutChimp. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-[#004EFF] font-medium">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#004EFF] transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-[#004EFF] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
