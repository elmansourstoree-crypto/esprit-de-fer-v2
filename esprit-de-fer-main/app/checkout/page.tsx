"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CreditCard,
  Smartphone,
  Truck,
  Shield,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/lib/store";
import { formatPrice, calculateShipping } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCart();
  const [step, setStep] = useState<"info" | "payment" | "confirmation">("info");
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "Dakar",
    region: "dakar",
    paymentMethod: "wave",
  });

  const subtotal = getTotal();
  const shipping = calculateShipping(form.region);
  const total = subtotal + shipping;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          phone: form.phone,
          items: items.map((item) => ({
            productId: item.id,
            name: item.name,
            size: item.size,
            color: item.color,
            price: item.price,
            quantity: item.quantity,
          })),
          shippingAddress: {
            street: form.address,
            city: form.city,
            region: form.region,
            country: "Sénégal",
            phone: form.phone,
          },
          paymentMethod: form.paymentMethod,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOrderNumber(data.order.orderNumber);
        setStep("confirmation");
        clearCart();
      }
    } catch {
      alert("Erreur lors de la commande. Réessaie.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && step !== "confirmation") {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="min-h-screen pt-32 text-center px-4">
          <h1 className="heading-lg mb-4">PANIER VIDE</h1>
          <p className="text-forge-silver mb-8">
            Ajoute des produits avant de commander.
          </p>
          <Link href="/boutique" className="btn-forge btn-forge-primary">
            RETOUR À LA BOUTIQUE
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24 pb-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-8 md:py-12">
          {/* Back link */}
          <Link
            href="/boutique"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.15em] text-forge-silver hover:text-ember transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            RETOUR À LA BOUTIQUE
          </Link>

          {/* Step indicator */}
          {step !== "confirmation" && (
            <div className="flex items-center gap-4 mb-12">
              {["info", "payment"].map((s, i) => (
                <div key={s} className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 flex items-center justify-center text-xs font-bold ${
                      step === s
                        ? "bg-ember text-white"
                        : i < ["info", "payment"].indexOf(step)
                          ? "bg-forge-steel text-ember"
                          : "bg-forge-steel/30 text-forge-gray"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span
                    className={`text-[10px] tracking-[0.15em] ${
                      step === s ? "text-white" : "text-forge-gray"
                    }`}
                  >
                    {s === "info" ? "INFORMATIONS" : "PAIEMENT"}
                  </span>
                  {i === 0 && (
                    <div className="w-12 h-[1px] bg-forge-iron/30" />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ─── Step 1: Info ───────────────────────────── */}
          {step === "info" && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="heading-md">INFORMATIONS DE LIVRAISON</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      PRÉNOM
                    </label>
                    <input
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      NOM
                    </label>
                    <input
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({ ...form, lastName: e.target.value })
                      }
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      TÉLÉPHONE
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+221 77 XXX XX XX"
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white placeholder:text-forge-gray focus:outline-none focus:border-ember"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                    ADRESSE
                  </label>
                  <input
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="Rue, quartier, repère..."
                    className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white placeholder:text-forge-gray focus:outline-none focus:border-ember"
                    required
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      VILLE
                    </label>
                    <input
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      RÉGION
                    </label>
                    <select
                      value={form.region}
                      onChange={(e) =>
                        setForm({ ...form, region: e.target.value })
                      }
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
                    >
                      <option value="dakar">Dakar</option>
                      <option value="thies">Thiès</option>
                      <option value="saintlouis">Saint-Louis</option>
                      <option value="kaolack">Kaolack</option>
                      <option value="ziguinchor">Ziguinchor</option>
                      <option value="other">Autre région</option>
                      <option value="international">International</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => setStep("payment")}
                  className="btn-forge btn-forge-primary w-full mt-6"
                >
                  CONTINUER VERS LE PAIEMENT
                </button>
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-forge-graphite border border-white/5 p-6 sticky top-28">
                  <h3 className="text-[11px] tracking-[0.15em] font-semibold mb-4">
                    RÉCAPITULATIF
                  </h3>
                  <div className="space-y-3 mb-6">
                    {items.map((item) => (
                      <div
                        key={`${item.id}-${item.size}-${item.color}`}
                        className="flex justify-between text-xs"
                      >
                        <span className="text-forge-silver">
                          {item.name} ({item.size}) × {item.quantity}
                        </span>
                        <span className="font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="divider-forge mb-4" />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-forge-silver">
                      <span>Sous-total</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-forge-silver">
                      <span>Livraison</span>
                      <span>{formatPrice(shipping)}</span>
                    </div>
                    <div className="divider-forge my-2" />
                    <div className="flex justify-between font-bold text-lg">
                      <span>TOTAL</span>
                      <span className="text-ember">{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── Step 2: Payment ────────────────────────── */}
          {step === "payment" && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="heading-md">MODE DE PAIEMENT</h2>
                <div className="space-y-3">
                  {[
                    {
                      id: "wave",
                      icon: Smartphone,
                      name: "Wave",
                      desc: "Paiement instantané via Wave",
                    },
                    {
                      id: "orange_money",
                      icon: Smartphone,
                      name: "Orange Money",
                      desc: "Paiement via Orange Money",
                    },
                    {
                      id: "card",
                      icon: CreditCard,
                      name: "Carte bancaire",
                      desc: "Visa / Mastercard",
                    },
                    {
                      id: "cod",
                      icon: Truck,
                      name: "Paiement à la livraison",
                      desc: "Uniquement à Dakar",
                    },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() =>
                        setForm({ ...form, paymentMethod: method.id })
                      }
                      className={`w-full flex items-center gap-4 p-4 border transition-all ${
                        form.paymentMethod === method.id
                          ? "border-ember bg-ember/5"
                          : "border-forge-iron/30 hover:border-forge-silver"
                      }`}
                    >
                      <method.icon
                        size={20}
                        className={
                          form.paymentMethod === method.id
                            ? "text-ember"
                            : "text-forge-silver"
                        }
                      />
                      <div className="text-left">
                        <p className="text-sm font-semibold">{method.name}</p>
                        <p className="text-[11px] text-forge-gray">
                          {method.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep("info")}
                    className="btn-forge btn-forge-outline flex-1"
                  >
                    RETOUR
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="btn-forge btn-forge-primary flex-1"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Shield size={16} />
                        CONFIRMER — {formatPrice(total)}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <div className="bg-forge-graphite border border-white/5 p-6 sticky top-28">
                  <h3 className="text-[11px] tracking-[0.15em] font-semibold mb-4">
                    RÉCAPITULATIF
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-forge-silver">
                      <span>Sous-total</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-forge-silver">
                      <span>Livraison</span>
                      <span>{formatPrice(shipping)}</span>
                    </div>
                    <div className="divider-forge my-2" />
                    <div className="flex justify-between font-bold text-lg">
                      <span>TOTAL</span>
                      <span className="text-ember">{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── Confirmation ───────────────────────────── */}
          {step === "confirmation" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center py-12"
            >
              <CheckCircle size={64} className="text-ember mx-auto mb-6" />
              <h1 className="heading-md mb-4">COMMANDE CONFIRMÉE 🔥</h1>
              <p className="text-forge-silver mb-2">
                Numéro de commande :
              </p>
              <p className="text-2xl font-heading font-bold text-ember mb-6">
                {orderNumber}
              </p>
              <p className="text-forge-silver text-sm mb-8">
                Un email de confirmation a été envoyé. Tu recevras une
                notification WhatsApp pour le suivi de ta livraison.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/boutique"
                  className="btn-forge btn-forge-primary"
                >
                  CONTINUER LE SHOPPING
                </Link>
                <Link
                  href="/"
                  className="btn-forge btn-forge-outline"
                >
                  RETOUR À L&apos;ACCUEIL
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </>
  );
}