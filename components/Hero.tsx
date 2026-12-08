"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ─── Background ────────────────────────────────── */}
      <div className="absolute inset-0 bg-forge-black">
        {/* Gradient Mesh */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(232,93,42,0.15) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 20% 80%, rgba(58,58,58,0.5) 0%, transparent 60%)",
          }}
        />
        {/* Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-forge-black/40 via-transparent to-forge-black" />
      </div>

      {/* ─── Content ───────────────────────────────────── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 w-full pt-24">
        <div className="flex flex-col items-center text-center">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-forge-iron/30 text-[10px] tracking-[0.3em] text-forge-silver">
              <span className="w-1.5 h-1.5 bg-ember rounded-full animate-pulse" />
              COLLECTION 2025 — NOUVEAU DROP
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="heading-xl mb-6"
          >
            <span className="block text-gradient">ESPRIT</span>
            <span className="block mt-2">
              DE{" "}
              <span className="text-ember-glow relative">
                FER
                <span
                  className="absolute -inset-x-4 -inset-y-2 bg-ember/10 blur-3xl -z-10"
                  aria-hidden="true"
                />
              </span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-forge-silver text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed"
          >
            Streetwear forgé par la discipline, bâti pour la résilience.
            Chaque pièce est une armure.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/boutique" className="btn-forge btn-forge-primary">
              DÉCOUVRIR LA COLLECTION
              <ArrowDown size={16} className="animate-bounce" />
            </Link>
            <Link href="/notre-esprit" className="btn-forge btn-forge-outline">
              NOTRE HISTOIRE
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ─── Scroll Indicator ──────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] text-forge-gray">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-forge-iron to-transparent" />
      </motion.div>
    </section>
  );
}