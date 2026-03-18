"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Shield, ArrowLeft, Mail } from "lucide-react";

const sections = [
  {
    title: "What We Provide",
    content: null,
    intro:
      "CheckoutChimp helps you protect and optimize your payment infrastructure. We provide tools for:",
    list: [
      "Gateway protection",
      "Smart routing & fallback",
      "Approval rate optimization",
      "Fraud prevention",
    ],
    outro: "We provide the system, you run your business.",
  },
  {
    title: "You Must",
    content: null,
    intro: null,
    list: [
      "Be at least 18 years old",
      "Operate a legitimate business",
      "Follow all applicable laws and payment processor rules",
    ],
    outro:
      "If your business violates regulations or processor policies, we may refuse or terminate access.",
  },
  {
    title: "Your Responsibility",
    content: null,
    intro: "You are fully responsible for:",
    list: [
      "Your transactions",
      "Your customers",
      "Your products or services",
      "Compliance with providers like Stripe, PayPal, etc.",
    ],
    outro:
      "CheckoutChimp does not act as a payment processor or merchant of record.",
  },
  {
    title: "No Guarantees",
    content: null,
    intro: "We improve performance, but we don't control external systems.",
    list: [
      "Payment processors can still decline, flag, or freeze accounts",
      "Approval rates are not guaranteed",
      "Chargebacks cannot be fully eliminated",
    ],
    outro: "You use CheckoutChimp at your own risk.",
  },
  {
    title: "Billing & Subscriptions",
    content: null,
    intro: null,
    list: [
      "All plans are billed monthly unless stated otherwise",
      "Payments are non-refundable unless required by law",
      "Failure to pay may result in service suspension",
    ],
    outro: "We may update pricing with notice.",
  },
  {
    title: "Third-Party Services",
    content: null,
    intro:
      "CheckoutChimp integrates with third-party platforms. We are not responsible for:",
    list: [
      "Their downtime or failures",
      "Account bans or restrictions",
      "Policy changes or decisions",
    ],
    outro: "Your relationship with those providers is separate.",
  },
  {
    title: "Security",
    content: "We use secure, compliance-focused infrastructure.",
    intro: null,
    list: [],
    outro: null,
  },
  {
    title: "Prohibited Use",
    content: null,
    intro: "You may not use CheckoutChimp for:",
    list: [
      "Fraud or illegal activity",
      "Circumventing payment processor rules",
      "High-risk activity without proper compliance",
      "Any use that harms our platform",
    ],
    outro: "Violation may result in immediate termination.",
  },
  {
    title: "Suspension & Termination",
    content: null,
    intro: "We may suspend or terminate your account if:",
    list: [
      "You violate these terms",
      "Your activity creates excessive risk",
      "Required by law or partners",
    ],
    outro: "No prior notice is required in critical cases.",
  },
  {
    title: "Limitation of Liability",
    content: null,
    intro:
      "To the maximum extent permitted by law, CheckoutChimp is not liable for:",
    list: [
      "Lost revenue or profits",
      "Payment processor shutdowns",
      "Chargebacks or disputes",
      "Business interruptions",
    ],
    outro:
      "Our total liability is limited to the amount you paid us in the last 30 days.",
  },
  {
    title: "Updates",
    content:
      "We may update these terms at any time. Continued use means you accept the latest version.",
    intro: null,
    list: [],
    outro: null,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Inter',sans-serif] selection:bg-[#004EFF] selection:text-white overflow-x-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-100/60 blur-[150px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-[30%] right-0 w-[500px] h-[500px] bg-sky-100/50 blur-[150px] rounded-full pointer-events-none translate-x-1/2" />

      {/* Navbar */}
      <header className="pt-6 px-4 md:px-8 fixed top-0 left-0 right-0 z-50">
        <nav className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
            <Image src="/images/logo.svg" alt="CheckoutChimp" width={120} height={34} />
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
            <Shield className="w-3.5 h-3.5 text-[#004EFF]" />
            Legal
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Terms &amp; Conditions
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
              By using CheckoutChimp, you agree to these Terms &amp; Conditions.
              Please read them carefully before using our platform.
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
                {sec.content && (
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {sec.content}
                  </p>
                )}
                {sec.list && sec.list.length > 0 && (
                  <ul className="space-y-2 mb-3">
                    {sec.list.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-slate-600 text-sm sm:text-base">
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
                  Have questions about these terms? Reach out to us.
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
          <Image src="/images/logo.svg" alt="CheckoutChimp" width={112} height={32} />
          <p>© {new Date().getFullYear()} CheckoutChimp. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-[#004EFF] transition-colors">Privacy</Link>
            <Link href="/terms" className="text-[#004EFF] font-medium">Terms</Link>
            <Link href="#" className="hover:text-[#004EFF] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
