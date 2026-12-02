"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/products-data";

const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

export default function FeaturedProducts() {
  return (
    <section className="relative py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[10px] tracking-[0.3em] text-ember font-semibold"
            >
              PIÈCES SIGNATURE
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-lg mt-3"
            >
              LES <span className="text-ember">ESSENTIELS</span>
            </motion.h2>
          </div>
          <Link
            href="/boutique"
            className="flex items-center gap-2 text-[11px] tracking-[0.15em] text-forge-silver hover:text-ember transition-colors group"
          >
            VOIR TOUT
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product, i) => (
            <ProductCard
              key={product.id}
              product={{
                ...product,
                price: product.price,
                compareAtPrice: product.compareAtPrice,
              }}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}