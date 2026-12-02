"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

const LOOKBOOK_ITEMS = [
  { title: "FORGE ORIGIN", subtitle: "Les essentiels", accent: "#e85d2a" },
  { title: "ACIER NUIT", subtitle: "Édition nocturne", accent: "#4a6aff" },
  { title: "BRAISE", subtitle: "Capsule enflammée", accent: "#ff6b35" },
  { title: "STREET CODE", subtitle: "L'uniforme urbain", accent: "#25D366" },
  { title: "DISCIPLINE", subtitle: "L'armure quotidienne", accent: "#cccccc" },
];

export default function LookbookSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 mb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
            LOOKBOOK
          </span>
          <h2 className="heading-lg mt-3">VISUELS DE FORCE</h2>
        </motion.div>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={containerRef}
        className="flex gap-4 md:gap-6 overflow-x-auto no-scrollbar px-4 md:px-6 pb-4"
      >
        {LOOKBOOK_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 w-[280px] md:w-[400px] aspect-[3/4] relative overflow-hidden group"
            style={{
              background: `linear-gradient(135deg, #111 0%, ${item.accent}15 50%, #0a0a0a 100%)`,
            }}
          >
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />

            {/* Center element */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-20 h-20 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-700"
                style={{ borderColor: `${item.accent}30` }}
              >
                <span
                  className="font-heading font-black text-2xl"
                  style={{ color: `${item.accent}40` }}
                >
                  {item.title.charAt(0)}
                </span>
              </div>
            </div>

            {/* Label */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-forge-black/60 to-transparent">
              <span
                className="text-[9px] tracking-[0.3em] font-semibold"
                style={{ color: item.accent }}
              >
                {item.subtitle.toUpperCase()}
              </span>
              <h3 className="font-heading font-bold text-xl tracking-wide mt-1">
                {item.title}
              </h3>
            </div>

            {/* Border */}
            <div
              className="absolute inset-0 border border-white/5 group-hover:border-opacity-100 transition-colors duration-500"
              style={{ borderColor: `${item.accent}20` }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}