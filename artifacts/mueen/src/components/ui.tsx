import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Droplets } from "lucide-react";

export function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-24"
      >
        <path
          d="M0,64 C240,110 480,20 720,54 C960,88 1200,30 1440,64 L1440,120 L0,120 Z"
          fill="currentColor"
          className="text-deep-600/10"
        />
      </svg>
    </div>
  );
}

export function Logo({ size = "md", light = false }: { size?: "sm" | "md" | "lg"; light?: boolean }) {
  const dims = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const text = size === "lg" ? "text-3xl" : size === "sm" ? "text-lg" : "text-2xl";
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${dims} rounded-2xl bg-gradient-to-br from-deep-400 via-deep-500 to-deep-700 shadow-lg shadow-deep-500/30 flex items-center justify-center`}
      >
        <Droplets className="h-1/2 w-1/2 text-white" strokeWidth={2.2} />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${text} font-extrabold tracking-tight ${light ? "text-white" : "text-deep-900"}`}
        >
          معين
        </span>
        <span
          className={`text-[10px] font-medium tracking-widest ${light ? "text-deep-100/80" : "text-deep-500"}`}
        >
          MUEEN
        </span>
      </div>
    </div>
  );
}

export function PremiumCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-3xl glass shadow-xl shadow-deep-900/5 ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px shimmer-line" />
      {children}
    </motion.div>
  );
}

export function WaterTank({ percent, className = "" }: { percent: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-deep-50 border border-deep-100 ${className}`}>
      <div
        className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-deep-500 via-deep-400 to-deep-300 transition-all duration-1000 ease-out"
        style={{ height: `${clamped}%` }}
      >
        <div className="absolute -top-2 inset-x-0 h-4 slosh">
          <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,10 Q25,0 50,10 T100,10 T150,10 T200,10 V20 H0 Z"
              fill="#38bdf8"
            />
          </svg>
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-4xl font-extrabold text-deep-900 drop-shadow-sm">
          {Math.round(clamped)}%
        </span>
      </div>
      {/* measurement ticks */}
      {[25, 50, 75].map((tick) => (
        <div
          key={tick}
          className="absolute inset-x-4 border-t border-dashed border-deep-200/80"
          style={{ bottom: `${tick}%` }}
        />
      ))}
    </div>
  );
}
