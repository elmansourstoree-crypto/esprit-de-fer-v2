"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/products-data";

export default function CollectionsShowcase() {
  return (
    <section className="relative py-20 md:py-32 bg-forge-dark">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
            COLLECTIONS
          </span>
          <h2 className="heading-lg mt-3">NOS UNIVERS</h2>
        </motion.div>

        {/* Collection Cards */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {COLLECTIONS.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
            >
              <Link
                href={`/collections/${col.slug}`}
                className="group block relative aspect-[4/5] overflow-hidden bg-forge-graphite border border-white/3 hover:border-ember/20 transition-all duration-700"
              >
                {/* Background gradient per collection */}
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    background:
                      i === 0
                        ? "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #111 100%)"
                        : i === 1
                          ? "linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0a0a0a 100%)"
                          : "linear-gradient(135deg, #1a0a0a 0%, #3a1a0a 50%, #0a0a0a 100%)",
                  }}
                />

                {/* Metal texture grid */}
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                {/* Collection Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 border border-forge-iron/20 flex items-center justify-center group-hover:border-ember/30 transition-colors duration-500">
                    <span className="font-heading font-black text-3xl text-forge-iron/30 group-hover:text-ember/40 transition-colors duration-500">
                      {col.name.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-forge-black/80 via-forge-black/40 to-transparent">
                  <span className="text-[9px] tracking-[0.3em] text-forge-silver block mb-2">
                    {col.season?.toUpperCase()}
                  </span>
                  <h3 className="heading-md mb-2 group-hover:text-ember transition-colors duration-500">
                    {col.name}
                  </h3>
                  <p className="text-sm text-forge-silver mb-4 line-clamp-2">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-ember font-semibold">
                    DÉCOUVRIR
                    <ArrowUpRight
                      size={12}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}