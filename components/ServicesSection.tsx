"use client";

import {
  Shield,
  RefreshCw,
  Server,
  Search,
  CheckCircle,
  Settings,
  AlertTriangle,
  Lock,
  CreditCard,
  Code,
  FileText,
} from "lucide-react";
import { motion, type Variants } from "motion/react";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export function ServicesSection() {
  return (
    <section
      className="py-14 sm:py-20 xl:py-24 px-4 border-t border-slate-200 bg-slate-50 relative overflow-hidden"
      id="services"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-100/50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-8 sm:mb-12 xl:mb-16 flex flex-col items-start"
        >
          <motion.div
            variants={fadeUpVariant}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-medium text-slate-600 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#004EFF] animate-pulse"></span>
            What We Do
          </motion.div>
          <motion.h2
            variants={fadeUpVariant}
            className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold mb-4 tracking-tight text-slate-900"
          >
            Complete Payment Gateway Protection
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-base sm:text-lg text-slate-600 max-w-2xl">
            We protect, manage, and optimize your payment ecosystem so you can scale confidently.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Card 1: Risk Mitigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 xl:p-10 flex flex-col justify-between overflow-hidden relative group"
          >
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#004EFF]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-10 relative z-10 mt-2">
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center border border-blue-200">
                    <span className="text-[#004EFF] text-lg font-black leading-none pb-1">*</span>
                  </div>
                </div>
                <div>
                  <span className="font-semibold text-slate-900 block text-lg mb-1">
                    Risk mitigation
                  </span>
                  <span className="text-slate-600">
                    Safeguard transactions and prevent devastating chargeback spikes.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1">
                  <div className="w-6 h-6 rounded-full bg-sky-50 flex items-center justify-center border border-sky-200">
                    <span className="text-sky-500 text-lg font-black leading-none pb-1">*</span>
                  </div>
                </div>
                <div>
                  <span className="font-semibold text-slate-900 block text-lg mb-1">
                    Approval rate optimization
                  </span>
                  <span className="text-slate-600">
                    Leverage smart data routing to maximize successful payments.
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:bg-slate-100 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4 border border-blue-100">
                  <RefreshCw className="w-5 h-5 text-[#004EFF]" />
                </div>
                <h4 className="text-slate-900 font-semibold mb-2">Smart routing &amp; fallback</h4>
                <p className="text-sm text-slate-600">
                  Automatically switch gateways instantly if one fails.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:bg-slate-100 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center mb-4 border border-sky-100">
                  <Server className="w-5 h-5 text-sky-500" />
                </div>
                <h4 className="text-slate-900 font-semibold mb-2">Dedicated infrastructure</h4>
                <p className="text-sm text-slate-600">
                  Isolated high-performance servers for clean processing.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Fraud Prevention */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 xl:p-10 flex flex-col overflow-hidden relative group"
          >
            <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#004EFF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 relative z-10">
              Fraud prevention systems
            </h3>
            <p className="text-slate-600 relative z-10">
              Keep your business running safely with advanced threat detection and real-time
              monitoring.
            </p>

            <div className="relative flex-grow min-h-50 sm:min-h-62.5 mt-16 sm:mt-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent z-10 bottom-0 top-1/2" />
              <div className="absolute w-[300px] h-[300px] rounded-full border border-slate-100 animate-[spin_30s_linear_infinite]" />
              <div className="absolute w-[220px] h-[220px] rounded-full border border-slate-200 animate-[spin_20s_linear_infinite_reverse]" />
              <div className="absolute w-[140px] h-[140px] rounded-full border border-slate-200 flex items-center justify-center bg-slate-50" />
              <div className="absolute w-[80px] h-[80px] rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shadow-[0_0_30px_rgba(0,78,255,0.2)] z-10 backdrop-blur-md">
                <Shield className="w-8 h-8 text-[#004EFF]" />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[10%] left-[20%] p-3 bg-white rounded-2xl border border-slate-200 shadow-sm z-20"
              >
                <Search className="w-5 h-5 text-sky-500" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-[20%] right-[15%] p-3 bg-white rounded-2xl border border-slate-200 shadow-sm z-20"
              >
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-[20%] left-[15%] p-3 bg-white rounded-2xl border border-slate-200 shadow-sm z-20"
              >
                <Lock className="w-5 h-5 text-indigo-500" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-[10%] right-[25%] p-3 bg-white rounded-2xl border border-slate-200 shadow-sm z-20"
              >
                <CheckCircle className="w-5 h-5 text-[#004EFF]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Card 3: Compliance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 xl:p-10 flex flex-col overflow-hidden relative group"
          >
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#004EFF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 relative z-10">
              Compliance support
            </h3>
            <p className="text-slate-600 relative z-10">
              Get PCI-DSS compliant solutions and built-in legal safeguards around your unique
              setup.
            </p>

            <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden font-mono text-sm relative z-10 shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-sky-500" />
                  <span className="text-slate-600 font-medium text-xs tracking-wider">
                    compliance_check.ts
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                </div>
              </div>
              <div className="p-5 text-slate-700 space-y-2 overflow-x-auto">
                <div className="text-sky-600">
                  import{" "}
                  <span className="text-slate-700">{`{ PCI_DSS }`}</span> from{" "}
                  <span className="text-[#004EFF]">&apos;@checkout/compliance&apos;</span>;
                </div>
                <br />
                <div className="text-blue-600">
                  async function{" "}
                  <span className="text-yellow-600">verifyTransaction</span>
                  <span className="text-slate-700">(tx)</span> {`{`}
                </div>
                <div className="pl-4">
                  const status = await PCI_DSS.validate(tx);
                </div>
                <div className="pl-4 mt-2 text-slate-400 italic">
                  // Ensures end-to-end encryption
                </div>
                <div className="pl-4">if (status.secure) {`{`}</div>
                <div className="pl-8 text-green-600">
                  return{" "}
                  <span className="text-yellow-600">routeToGateway</span>
                  <span className="text-slate-700">(tx);</span>
                </div>
                <div className="pl-4">{`}`}</div>
                <div className="pl-4 text-red-500">
                  throw new{" "}
                  <span className="text-yellow-600">Error</span>
                  <span className="text-slate-700">(&quot;Compliance Failed&quot;);</span>
                </div>
                <div>{`}`}</div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Unified Management */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 xl:p-10 flex flex-col overflow-hidden relative group"
          >
            <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#004EFF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 relative z-10">
              Unified Management
            </h3>
            <p className="text-slate-600 relative z-10">
              Control all your gateways, routing logic, and analytics from one powerful dashboard.
            </p>

            <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-5 relative z-10 shadow-sm">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Settings className="w-3.5 h-3.5 text-[#004EFF]" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">Active Processors</span>
                </div>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>{" "}
                  Live
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: "Stripe Primary",
                    vol: "$145k/mo",
                    status: "Active",
                    icon: CreditCard,
                    color: "text-green-600",
                    bg: "bg-green-100",
                    border: "border-green-200",
                  },
                  {
                    name: "Authorize.net",
                    vol: "$85k/mo",
                    status: "Active",
                    icon: Shield,
                    color: "text-green-600",
                    bg: "bg-green-100",
                    border: "border-green-200",
                  },
                  {
                    name: "PayPal Backup",
                    vol: "Standby",
                    status: "Ready",
                    icon: FileText,
                    color: "text-indigo-600",
                    bg: "bg-indigo-100",
                    border: "border-indigo-200",
                  },
                ].map((gw, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-100 hover:bg-slate-50 transition-colors cursor-default shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
                        <gw.icon className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <span className="font-medium text-slate-900 text-sm block">{gw.name}</span>
                        <span className="text-xs text-slate-500">{gw.vol}</span>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-md border ${gw.bg} ${gw.color} ${gw.border}`}
                    >
                      {gw.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 flex justify-between items-center">
                <span className="text-xs text-slate-500">Total volume this week</span>
                <span className="text-sm font-bold text-[#004EFF]">$230,450.00</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
