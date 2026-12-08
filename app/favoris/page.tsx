"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/lib/store";
import { PRODUCTS } from "@/lib/products-data";

export default function FavorisPage() {
  const { items } = useWishlist();
  const wishlistProducts = PRODUCTS.filter((p) => items.includes(p.id));

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              FAVORIS
            </span>
            <h1 className="heading-lg mt-3">TES PIÈCES COUP DE CŒUR</h1>
          </motion.div>

          {wishlistProducts.length === 0 ? (
            <div className="text-center py-20">
              <Heart size={48} className="text-forge-iron/30 mx-auto mb-4" />
              <p className="text-forge-silver text-lg mb-2">
                Aucun favori pour le moment
              </p>
              <p className="text-forge-gray text-sm mb-6">
                Ajoute des pièces à tes favoris en cliquant sur le cœur
              </p>
              <Link href="/boutique" className="btn-forge btn-forge-primary">
                DÉCOUVRIR LA BOUTIQUE
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {wishlistProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}