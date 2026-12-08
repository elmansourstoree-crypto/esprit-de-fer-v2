"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { COLLECTIONS, PRODUCTS } from "@/lib/products-data";

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              COLLECTIONS
            </span>
            <h1 className="heading-lg mt-3">NOS UNIVERS</h1>
            <p className="text-forge-silver mt-4 max-w-lg">
              Chaque collection raconte une histoire. Trouve celle qui te
              correspond.
            </p>
          </motion.div>
        </section>

        <section className="max-w-[1440px] mx-auto px-4 md:px-6 pb-20 md:pb-32">
          <div className="space-y-8">
            {COLLECTIONS.map((col, i) => {
              const colProducts = PRODUCTS.filter(
                (p) => p.collectionSlug === col.slug
              );
              return (
                <motion.div
                  key={col.slug}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <Link
                    href={`/boutique?collection=${col.slug}`}
                    className="group block relative overflow-hidden bg-forge-graphite border border-white/5 hover:border-ember/20 transition-all duration-700"
                  >
                    <div className="grid md:grid-cols-2 min-h-[400px]">
                      {/* Visual */}
                      <div
                        className="relative flex items-center justify-center p-12"
                        style={{
                          background:
                            i === 0
                              ? "linear-gradient(135deg, #111 0%, #1a1a1a 50%, #222 100%)"
                              : i === 1
                                ? "linear-gradient(135deg, #0a0a1a 0%, #15152a 50%, #0a0a15 100%)"
                                : "linear-gradient(135deg, #1a0a0a 0%, #2a1510 50%, #1a0a0a 100%)",
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-[0.04]"
                          style={{
                            backgroundImage:
                              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                            backgroundSize: "50px 50px",
                          }}
                        />
                        <div className="relative w-32 h-32 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                          <span className="font-heading font-black text-6xl text-white/10">
                            {col.name.charAt(0)}
                          </span>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-8 md:p-12 flex flex-col justify-center">
                        <span className="text-[9px] tracking-[0.3em] text-forge-silver mb-3">
                          {col.season?.toUpperCase()}
                        </span>
                        <h2 className="heading-lg mb-4 group-hover:text-ember transition-colors">
                          {col.name}
                        </h2>
                        <p className="text-forge-silver mb-4">
                          {col.description}
                        </p>
                        <p className="text-xs text-forge-gray mb-6">
                          {colProducts.length} pièce
                          {colProducts.length > 1 ? "s" : ""}
                        </p>
                        <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-ember font-semibold">
                          EXPLORER
                          <ArrowUpRight
                            size={14}
                            className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}