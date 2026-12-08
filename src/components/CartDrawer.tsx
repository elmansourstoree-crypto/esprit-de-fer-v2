"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, setOpen, removeItem, updateQuantity, getTotal } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-forge-dark border-l border-white/5 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-ember" />
                <h2 className="font-heading font-bold text-sm tracking-[0.15em] uppercase">
                  Panier ({items.length})
                </h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-forge-silver hover:text-white transition-colors"
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag
                    size={48}
                    className="text-forge-iron/30 mb-4"
                  />
                  <p className="text-forge-silver text-sm mb-2">
                    Ton panier est vide
                  </p>
                  <p className="text-forge-gray text-xs mb-6">
                    Découvre nos dernières créations
                  </p>
                  <Link
                    href="/boutique"
                    onClick={() => setOpen(false)}
                    className="btn-forge btn-forge-primary text-xs"
                  >
                    SHOP MAINTENANT
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={`${item.id}-${item.size}-${item.color}`}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 bg-forge-graphite p-3 border border-white/3"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-24 bg-forge-steel flex-shrink-0 flex items-center justify-center">
                      <span className="text-[9px] font-heading font-bold text-forge-iron/40 tracking-wider">
                        EDF
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-forge-light truncate">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-forge-gray mt-0.5">
                        {item.size} · {item.color}
                      </p>
                      <p className="text-sm font-bold text-ember mt-1">
                        {formatPrice(item.price)}
                      </p>

                      {/* Quantity */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-forge-iron/30">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.color,
                                item.quantity - 1
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center text-forge-silver hover:text-white transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 h-8 flex items-center justify-center text-xs font-semibold border-x border-forge-iron/30">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.color,
                                item.quantity + 1
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center text-forge-silver hover:text-white transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() =>
                            removeItem(item.id, item.size, item.color)
                          }
                          className="text-forge-gray hover:text-red-400 transition-colors"
                          aria-label="Supprimer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/5 px-6 py-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-forge-silver">Sous-total</span>
                  <span className="text-lg font-bold">{formatPrice(getTotal())}</span>
                </div>
                <p className="text-[11px] text-forge-gray">
                  Livraison calculée au checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="btn-forge btn-forge-primary w-full"
                >
                  COMMANDER
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}