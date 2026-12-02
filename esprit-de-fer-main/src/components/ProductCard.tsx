"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import { useCart, useWishlist } from "@/lib/store";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    compareAtPrice?: number;
    images: string[];
    colors?: { name: string; hex: string; images: string[] }[];
    isNew?: boolean;
    isLimited?: boolean;
    rating?: string | number;
  };
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [hovering, setHovering] = useState(false);
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const { addItem } = useCart();
  const { toggle: toggleWishlist, items: wishlistItems } = useWishlist();
  const isWished = wishlistItems.includes(product.id);

  const displayImage =
    hovering && product.colors?.[activeColorIdx]?.images?.[1]
      ? product.colors[activeColorIdx].images[1]
      : product.images[0] || product.colors?.[activeColorIdx]?.images?.[0] || "/images/placeholder.jpg";

  const discount =
    product.compareAtPrice
      ? getDiscountPercent(product.price, product.compareAtPrice)
      : 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Image Container */}
      <Link href={`/produit/${product.slug}`} className="block relative overflow-hidden bg-forge-graphite aspect-[3/4]">
        {/* Placeholder / Image */}
        <div className="absolute inset-0 bg-gradient-to-b from-forge-steel to-forge-dark flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border border-forge-iron/30 flex items-center justify-center mx-auto mb-3">
              <span className="font-heading font-black text-lg text-forge-iron/50">EDF</span>
            </div>
            <p className="text-[10px] tracking-[0.2em] text-forge-iron/40 uppercase">
              {product.name}
            </p>
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.isNew && (
            <span className="px-2.5 py-1 bg-ember text-white text-[9px] font-bold tracking-[0.15em] uppercase">
              Nouveau
            </span>
          )}
          {product.isLimited && (
            <span className="px-2.5 py-1 bg-forge-black/80 border border-ember/40 text-ember text-[9px] font-bold tracking-[0.15em] uppercase">
              Édition limitée
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 bg-white text-forge-black text-[9px] font-bold tracking-[0.15em]">
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={false}
          animate={{ opacity: hovering ? 1 : 0, y: hovering ? 0 : 10 }}
          className="absolute bottom-3 left-3 right-3 flex gap-2 z-10"
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem({
                id: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                size: "M",
                color: product.colors?.[0]?.name || "Noir",
                colorHex: product.colors?.[0]?.hex || "#000",
                image: product.images[0] || "/images/placeholder.jpg",
              });
            }}
            className="flex-1 flex items-center justify-center gap-2 bg-ember text-white py-3 text-[10px] font-bold tracking-[0.15em] hover:bg-ember-light transition-colors"
          >
            <ShoppingBag size={14} />
            AJOUTER
          </button>
          <Link
            href={`/produit/${product.slug}`}
            className="w-11 h-11 flex items-center justify-center bg-forge-black/80 border border-white/10 text-white hover:border-ember/40 transition-colors"
          >
            <Eye size={14} />
          </Link>
        </motion.div>

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center bg-forge-black/50 backdrop-blur-sm border border-white/10 hover:border-ember/30 transition-colors"
          aria-label="Ajouter aux favoris"
        >
          <Heart
            size={14}
            className={isWished ? "fill-ember text-ember" : "text-white/70"}
          />
        </button>
      </Link>

      {/* Product Info */}
      <div className="mt-4 space-y-2">
        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1.5">
            {product.colors.map((color, i) => (
              <button
                key={color.hex}
                onClick={() => setActiveColorIdx(i)}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  i === activeColorIdx
                    ? "border-ember scale-110"
                    : "border-forge-iron/30 hover:border-forge-silver"
                }`}
                style={{ backgroundColor: color.hex }}
                aria-label={`Couleur: ${color.name}`}
              />
            ))}
          </div>
        )}

        {/* Name & Price */}
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/produit/${product.slug}`}
            className="text-sm font-semibold tracking-wide text-forge-light hover:text-ember transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <div className="text-right flex-shrink-0">
            <span className="text-sm font-bold text-forge-white">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="block text-[11px] text-forge-gray line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}