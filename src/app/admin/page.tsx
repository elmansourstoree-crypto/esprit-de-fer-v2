"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  Settings,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { PRODUCTS } from "@/lib/products-data";

const STATS = [
  {
    label: "Ventes du mois",
    value: formatPrice(2450000),
    change: "+18%",
    icon: TrendingUp,
  },
  {
    label: "Commandes",
    value: "127",
    change: "+12%",
    icon: ShoppingCart,
  },
  {
    label: "Produits actifs",
    value: String(PRODUCTS.length),
    change: "",
    icon: Package,
  },
  {
    label: "Clients",
    value: "89",
    change: "+24%",
    icon: Users,
  },
];

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Tableau de bord", active: true },
  { icon: Package, label: "Produits" },
  { icon: ShoppingCart, label: "Commandes" },
  { icon: Users, label: "Clients" },
  { icon: Tag, label: "Promotions" },
  { icon: Settings, label: "Réglages" },
];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeNav, setActiveNav] = useState(0);

  if (!authenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-forge-black px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 border border-forge-iron flex items-center justify-center mx-auto mb-4">
              <span className="font-heading font-black text-2xl">EDF</span>
            </div>
            <h1 className="font-heading font-bold text-lg tracking-[0.15em]">
              ADMINISTRATION
            </h1>
            <p className="text-forge-gray text-xs mt-2">
              Connecte-toi pour gérer la boutique
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (password === "edf2025") setAuthenticated(true);
            }}
            className="space-y-4"
          >
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe admin"
              className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
            />
            <button
              type="submit"
              className="btn-forge btn-forge-primary w-full"
            >
              CONNEXION
            </button>
            <p className="text-[10px] text-forge-gray text-center">
              Démo : mot de passe = edf2025
            </p>
          </form>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-forge-black">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-forge-dark border-r border-white/5 min-h-screen p-4 hidden lg:block">
          <div className="mb-8 px-2">
            <div className="w-10 h-10 border border-forge-iron flex items-center justify-center">
              <span className="font-heading font-black text-sm">EDF</span>
            </div>
          </div>
          <nav className="space-y-1">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.label}
                onClick={() => setActiveNav(i)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs tracking-[0.1em] transition-colors ${
                  activeNav === i
                    ? "bg-ember/10 text-ember border-l-2 border-ember"
                    : "text-forge-silver hover:text-white hover:bg-forge-graphite"
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-8">
          <h1 className="heading-md mb-8">TABLEAU DE BORD</h1>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-forge-graphite border border-white/5 p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <stat.icon size={18} className="text-ember" />
                  {stat.change && (
                    <span className="text-[10px] text-green-400 font-semibold">
                      {stat.change}
                    </span>
                  )}
                </div>
                <p className="text-xl font-heading font-bold">{stat.value}</p>
                <p className="text-[10px] text-forge-gray mt-1 tracking-[0.1em]">
                  {stat.label.toUpperCase()}
                </p>
              </div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="bg-forge-graphite border border-white/5 p-6">
            <h2 className="text-sm font-semibold tracking-[0.1em] mb-4">
              COMMANDES RÉCENTES
            </h2>
            <div className="space-y-3">
              {[
                {
                  num: "EDF-001",
                  customer: "Mamadou D.",
                  amount: formatPrice(32000),
                  status: "En cours",
                  statusColor: "text-yellow-400",
                },
                {
                  num: "EDF-002",
                  customer: "Fatou S.",
                  amount: formatPrice(16000),
                  status: "Expédiée",
                  statusColor: "text-blue-400",
                },
                {
                  num: "EDF-003",
                  customer: "Ibrahima N.",
                  amount: formatPrice(56000),
                  status: "Livrée",
                  statusColor: "text-green-400",
                },
                {
                  num: "EDF-004",
                  customer: "Awa B.",
                  amount: formatPrice(42000),
                  status: "En attente",
                  statusColor: "text-forge-gray",
                },
              ].map((order) => (
                <div
                  key={order.num}
                  className="flex items-center justify-between py-3 border-b border-white/3 last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-forge-silver">
                      {order.num}
                    </span>
                    <span className="text-xs text-forge-light">
                      {order.customer}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-semibold">
                      {order.amount}
                    </span>
                    <span className={`text-[10px] ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Alert */}
          <div className="mt-6 bg-ember/5 border border-ember/20 p-4 flex items-start gap-3">
            <AlertCircle size={18} className="text-ember mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ember">Stock faible</p>
              <p className="text-xs text-forge-silver mt-1">
                Braise Hoodie XXL : 3 restants • Forge Sac : 5 restants
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}