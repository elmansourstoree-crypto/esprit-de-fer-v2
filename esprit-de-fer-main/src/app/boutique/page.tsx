"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Grid3X3, LayoutGrid, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/lib/products-data";
import { formatPrice } from "@/lib/utils";

type SortOption = "default" | "price-asc" | "price-desc" | "newest";

export default function BoutiquePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<SortOption>("default");
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [showLimited, setShowLimited] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (activeCategory) {
      result = result.filter((p) => p.categorySlug === activeCategory);
    }
    if (showLimited) {
      result = result.filter((p) => p.isLimited);
    }
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [activeCategory, sort, priceRange, showLimited]);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        {/* Header */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              BOUTIQUE
            </span>
            <h1 className="heading-lg mt-3">
              TOUT LE <span className="text-ember">CATALOGUE</span>
            </h1>
            <p className="text-forge-silver mt-4 max-w-lg">
              Chaque pièce est une armure. Choisis la tienne.
            </p>
          </motion.div>
        </section>

        {/* Filters Bar */}
        <section className="sticky top-16 z-30 glass border-b border-white/5">
          <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex-1 overflow-x-auto no-scrollbar">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`px-4 py-2 text-[10px] tracking-[0.15em] font-semibold whitespace-nowrap transition-all ${
                    !activeCategory
                      ? "bg-ember text-white"
                      : "bg-forge-steel/50 text-forge-silver hover:text-white"
                  }`}
                >
                  TOUT
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() =>
                      setActiveCategory(
                        activeCategory === cat.slug ? null : cat.slug
                      )
                    }
                    className={`px-4 py-2 text-[10px] tracking-[0.15em] font-semibold whitespace-nowrap transition-all ${
                      activeCategory === cat.slug
                        ? "bg-ember text-white"
                        : "bg-forge-steel/50 text-forge-silver hover:text-white"
                    }`}
                  >
                    {cat.name.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="bg-forge-steel/50 text-forge-silver text-[10px] tracking-[0.1em] px-3 py-2 border border-forge-iron/30 focus:outline-none focus:border-ember"
              >
                <option value="default">Tri par défaut</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="newest">Nouveautés</option>
              </select>
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="flex items-center gap-2 px-3 py-2 text-[10px] tracking-[0.1em] text-forge-silver border border-forge-iron/30 hover:border-ember/30 transition-colors"
              >
                <SlidersHorizontal size={14} />
                FILTRES
              </button>
            </div>
          </div>
        </section>

        {/* Filter Panel */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-forge-dark border-b border-white/5"
            >
              <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 flex flex-wrap gap-8 items-end">
                <div>
                  <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                    PRIX MAX: {formatPrice(priceRange[1])}
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={50000}
                    step={1000}
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-48 accent-ember"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showLimited}
                    onChange={(e) => setShowLimited(e.target.checked)}
                    className="accent-ember"
                  />
                  <span className="text-[10px] tracking-[0.15em] text-forge-silver">
                    ÉDITIONS LIMITÉES UNIQUEMENT
                  </span>
                </label>
                <button
                  onClick={() => {
                    setActiveCategory(null);
                    setSort("default");
                    setPriceRange([0, 50000]);
                    setShowLimited(false);
                  }}
                  className="text-[10px] tracking-[0.15em] text-ember hover:text-ember-light transition-colors"
                >
                  RÉINITIALISER
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-12">
          <p className="text-forge-gray text-xs mb-6">
            {filteredProducts.length} produit
            {filteredProducts.length > 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-forge-silver text-lg mb-2">
                Aucun produit trouvé
              </p>
              <p className="text-forge-gray text-sm">
                Essaie d&apos;autres filtres
              </p>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}