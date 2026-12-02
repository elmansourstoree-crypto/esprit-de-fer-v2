"use client";

import { useState, use } from "react";
import { motion } from "framer-motion";
import {
  Minus,
  Plus,
  Heart,
  Share2,
  Ruler,
  Truck,
  Shield,
  RotateCcw,
  Star,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import { useCart, useWishlist } from "@/lib/store";
import { formatPrice, getDiscountPercent, buildWhatsAppUrl } from "@/lib/utils";
import { PRODUCTS } from "@/lib/products-data";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "details" | "care">("desc");
  const { addItem } = useCart();
  const { toggle: toggleWishlist, items: wishlistItems } = useWishlist();

  if (!product) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="min-h-screen pt-32 text-center">
          <h1 className="heading-lg">PRODUIT INTROUVABLE</h1>
          <p className="text-forge-silver mt-4">
            Ce produit n&apos;existe pas ou a été retiré.
          </p>
        </main>
        <Footer />
      </>
    );
  }

  const isWished = wishlistItems.includes(product.id);
  const discount = product.compareAtPrice
    ? getDiscountPercent(product.price, product.compareAtPrice)
    : 0;

  const related = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      size: selectedSize,
      color: product.colors[selectedColor]?.name || "Standard",
      colorHex: product.colors[selectedColor]?.hex || "#000",
      image: product.images[0] || "/images/placeholder.jpg",
    });
  };

  const whatsappUrl = selectedSize
    ? buildWhatsAppUrl({
        name: product.name,
        size: selectedSize,
        color: product.colors[selectedColor]?.name || "Standard",
        price: product.price,
        slug: product.slug,
      })
    : "#";

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 md:py-16">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
            {/* ─── Image Gallery ─────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Main Image */}
              <div className="aspect-[3/4] bg-forge-graphite border border-white/5 relative overflow-hidden mb-4">
                <div className="absolute inset-0 bg-gradient-to-b from-forge-steel to-forge-dark flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-28 h-28 border border-forge-iron/20 flex items-center justify-center mx-auto mb-4">
                      <span className="font-heading font-black text-4xl text-forge-iron/30">
                        EDF
                      </span>
                    </div>
                    <p className="text-[11px] tracking-[0.2em] text-forge-iron/40 uppercase">
                      {product.name}
                    </p>
                    <p className="text-[9px] tracking-[0.15em] text-forge-iron/25 mt-1">
                      {product.colors[selectedColor]?.name}
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="px-3 py-1 bg-ember text-white text-[9px] font-bold tracking-[0.15em]">
                      NOUVEAU
                    </span>
                  )}
                  {product.isLimited && (
                    <span className="px-3 py-1 bg-forge-black/80 border border-ember/40 text-ember text-[9px] font-bold tracking-[0.15em]">
                      ÉDITION LIMITÉE
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="px-3 py-1 bg-white text-forge-black text-[9px] font-bold">
                      -{discount}%
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2">
                {product.colors[selectedColor]?.images?.map((_, i) => (
                  <div
                    key={i}
                    className="w-20 h-24 bg-forge-graphite border border-white/5 flex items-center justify-center cursor-pointer hover:border-ember/30 transition-colors"
                  >
                    <span className="text-[8px] text-forge-iron/30">{i + 1}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ─── Product Details ───────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:sticky lg:top-28 lg:self-start"
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-[10px] tracking-[0.15em] text-forge-gray mb-6">
                <span>ACCUEIL</span>
                <span>/</span>
                <span>BOUTIQUE</span>
                <span>/</span>
                <span className="text-forge-silver">{product.name.toUpperCase()}</span>
              </div>

              {/* Title & Price */}
              <h1 className="heading-lg mb-3">{product.name}</h1>
              <p className="text-forge-silver text-sm mb-6">
                {product.shortDescription}
              </p>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-2xl md:text-3xl font-heading font-bold text-ember">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-lg text-forge-gray line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < Math.round(Number(product.rating))
                          ? "fill-ember text-ember"
                          : "text-forge-iron"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-forge-silver">
                  {product.rating} ({product.reviewCount} avis)
                </span>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <p className="text-[10px] tracking-[0.15em] text-forge-gray mb-3">
                  COULEUR:{" "}
                  <span className="text-forge-light">
                    {product.colors[selectedColor]?.name}
                  </span>
                </p>
                <div className="flex gap-2">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 border-2 transition-all ${
                        i === selectedColor
                          ? "border-ember scale-110"
                          : "border-forge-iron/30 hover:border-forge-silver"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] tracking-[0.15em] text-forge-gray">
                    TAILLE:{" "}
                    <span className="text-forge-light">
                      {selectedSize || "Sélectionne"}
                    </span>
                  </p>
                  <button className="text-[10px] tracking-[0.15em] text-ember hover:text-ember-light flex items-center gap-1">
                    <Ruler size={12} />
                    GUIDE DES TAILLES
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const stock =
                      product.stock[
                        size as keyof typeof product.stock
                      ] || 0;
                    const outOfStock = stock === 0;
                    return (
                      <button
                        key={size}
                        onClick={() => !outOfStock && setSelectedSize(size)}
                        disabled={outOfStock}
                        className={`min-w-[52px] h-12 flex items-center justify-center text-xs font-semibold tracking-wider transition-all ${
                          selectedSize === size
                            ? "bg-ember text-white border border-ember"
                            : outOfStock
                              ? "bg-forge-steel/30 text-forge-iron/40 border border-forge-iron/10 cursor-not-allowed line-through"
                              : "bg-forge-graphite text-forge-light border border-forge-iron/30 hover:border-forge-silver"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex gap-3 mb-4">
                <div className="flex items-center border border-forge-iron/30">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-forge-silver hover:text-white transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 h-12 flex items-center justify-center text-sm font-semibold border-x border-forge-iron/30">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-forge-silver hover:text-white transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className={`flex-1 btn-forge btn-forge-primary ${
                    !selectedSize ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  AJOUTER AU PANIER
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center gap-2 px-4 py-3 text-[10px] tracking-[0.15em] border border-forge-iron/30 hover:border-ember/30 transition-colors"
                >
                  <Heart
                    size={14}
                    className={isWished ? "fill-ember text-ember" : ""}
                  />
                  {isWished ? "DANS FAVORIS" : "FAVORIS"}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 text-[10px] tracking-[0.15em] border border-forge-iron/30 hover:border-[#25D366]/30 text-[#25D366] transition-colors"
                >
                  <MessageCircle size={14} />
                  COMMANDER WHATSAPP
                </a>
                <button className="w-12 h-12 flex items-center justify-center border border-forge-iron/30 hover:border-forge-silver transition-colors">
                  <Share2 size={14} className="text-forge-silver" />
                </button>
              </div>

              {/* Shipping Info */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { icon: Truck, text: "Livraison Dakar 24-48h" },
                  { icon: Shield, text: "Paiement sécurisé" },
                  { icon: RotateCcw, text: "Retour sous 14 jours" },
                  { icon: Star, text: "Qualité garantie" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 text-[10px] text-forge-silver"
                  >
                    <Icon size={14} className="text-ember" />
                    {text}
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="border-t border-white/5 pt-6">
                <div className="flex gap-6 mb-6">
                  {[
                    { id: "desc" as const, label: "DESCRIPTION" },
                    { id: "details" as const, label: "DÉTAILS" },
                    { id: "care" as const, label: "ENTRETIEN" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`text-[10px] tracking-[0.15em] pb-2 border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? "border-ember text-ember"
                          : "border-transparent text-forge-gray hover:text-forge-silver"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="text-sm text-forge-silver leading-relaxed">
                  {activeTab === "desc" && <p>{product.description}</p>}
                  {activeTab === "details" && (
                    <div className="space-y-3">
                      <p>
                        <span className="text-forge-gray">Matière:</span>{" "}
                        {product.material}
                      </p>
                      <p>
                        <span className="text-forge-gray">Tailles:</span>{" "}
                        {product.sizes.join(", ")}
                      </p>
                      {product.features.map((f) => (
                        <p key={f} className="flex items-start gap-2">
                          <span className="text-ember mt-1">•</span>
                          {f}
                        </p>
                      ))}
                    </div>
                  )}
                  {activeTab === "care" && <p>{product.careInstructions}</p>}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ─── Related Products ─────────────────────── */}
          {related.length > 0 && (
            <section className="mt-20 md:mt-32">
              <h2 className="heading-md mb-8">TU VAS AUSSI AIMER</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}