"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  Search,
  Heart,
} from "lucide-react";
import { useCart, useUI } from "@/lib/store";

const NAV_LINKS = [
  { href: "/boutique", label: "BOUTIQUE" },
  { href: "/collections", label: "COLLECTIONS" },
  { href: "/notre-esprit", label: "NOTRE ESPRIT" },
  { href: "/lookbook", label: "LOOKBOOK" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { menuOpen, setMenuOpen } = useUI();
  const { toggleCart, getItemCount } = useCart();
  const itemCount = useCart((s) => s.items.reduce((a, i) => a + i.quantity, 0));

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ─── Top Bar ─────────────────────────────────── */}
      <div className="hidden md:block bg-forge-dark border-b border-white/5 text-[11px] tracking-[0.2em] text-forge-silver">
        <div className="max-w-[1440px] mx-auto px-6 py-2 flex justify-between items-center">
          <span>FORGÉ AU SÉNÉGAL 🇸🇳</span>
          <div className="flex gap-6">
            <span>LIVRAISON MONDIALE</span>
            <span>PAIEMENT SÉCURISÉ</span>
          </div>
        </div>
      </div>

      {/* ─── Main Nav ────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass py-3 shadow-2xl shadow-black/50"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-50">
            <div className="flex items-center gap-3">
              {/* Monogram EDF */}
              <div className="w-10 h-10 md:w-12 md:h-12 border border-forge-iron flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-ember/0 group-hover:bg-ember/20 transition-colors duration-500" />
                <span className="font-heading font-black text-sm md:text-base tracking-[0.15em] relative z-10">
                  EDF
                </span>
              </div>
              <div className="hidden sm:block">
                <div className="font-heading font-black text-sm tracking-[0.3em] leading-none">
                  ESPRIT DE FER
                </div>
                <div className="text-[9px] tracking-[0.35em] text-forge-silver mt-0.5">
                  FORGÉ, PAS FABRIQUÉ.
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] font-semibold tracking-[0.2em] text-forge-light hover:text-ember transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ember transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              className="hidden md:flex w-10 h-10 items-center justify-center text-forge-silver hover:text-white transition-colors"
              aria-label="Rechercher"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <Link
              href="/favoris"
              className="hidden md:flex w-10 h-10 items-center justify-center text-forge-silver hover:text-white transition-colors"
              aria-label="Favoris"
            >
              <Heart size={18} strokeWidth={1.5} />
            </Link>
            <button
              onClick={toggleCart}
              className="relative w-10 h-10 flex items-center justify-center text-forge-silver hover:text-white transition-colors"
              aria-label="Panier"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {mounted && itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-ember text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center"
              aria-label="Menu"
            >
              {menuOpen ? (
                <X size={22} className="text-forge-white" />
              ) : (
                <Menu size={22} className="text-forge-white" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* ─── Full-screen Mobile Menu ──────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-forge-black/98 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="heading-lg text-forge-white hover:text-ember transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 flex flex-col items-center gap-4"
              >
                <Link
                  href="/boutique"
                  onClick={() => setMenuOpen(false)}
                  className="btn-forge btn-forge-primary"
                >
                  SHOP MAINTENANT
                </Link>
                <Link
                  href="/notre-esprit"
                  onClick={() => setMenuOpen(false)}
                  className="text-[11px] tracking-[0.2em] text-forge-silver hover:text-ember transition-colors"
                >
                  DÉCOUVRIR L&apos;UNIVERS
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}