"use client";

import { motion } from "motion/react";

export function RotatingLogoCircle({
  diameter,
  duration,
  reverse = false,
  items,
}: {
  diameter: number;
  duration: number;
  reverse?: boolean;
  items: { label: string; icon: React.ReactNode; angle: number }[];
}) {
  const radius = diameter / 2;
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 border border-slate-200 rounded-full pointer-events-none"
      style={{ width: diameter, height: diameter, x: "-50%", y: "-50%" }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {items.map((item, idx) => {
        const angleRad = (item.angle * Math.PI) / 180;
        const x = radius * Math.cos(angleRad);
        const y = radius * Math.sin(angleRad);

        return (
          <motion.div
            key={idx}
            className="absolute top-1/2 left-1/2 bg-white border border-slate-100 rounded-2xl w-20 h-20 flex items-center justify-center shadow-lg z-0 pointer-events-auto group"
            style={{
              x: `calc(-50% + ${x}px)`,
              y: `calc(-50% + ${y}px)`,
            }}
            animate={{ rotate: reverse ? 360 : -360 }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
          >
            <div className="flex items-center justify-center w-full h-full text-slate-500 group-hover:text-[#004EFF] transition-colors relative">
              {item.icon}
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-slate-800 text-white text-[10px] font-bold tracking-wider px-2 py-1 rounded-md -bottom-8 shadow-md">
                {item.label}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
