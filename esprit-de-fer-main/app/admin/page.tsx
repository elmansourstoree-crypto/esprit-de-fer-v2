"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tag,
  Settings,
  TrendingUp,
  Plus,
  Trash2,
  Edit3,
  LogOut,
  Search,
  CheckCircle2,
  X,
  RefreshCw,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  compareAtPrice?: string | null;
  images?: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  isLimited?: boolean;
  isActive?: boolean;
  stock?: Record<string, number>;
}

interface Order {
  id: string;
  customer_name?: string;
  customer_email?: string;
  total?: number | string;
  status?: string;
  created_at?: string;
}

interface Stats {
  totalRevenue: number;
  ordersCount: number;
  activeProducts: number;
  totalProducts: number;
  customersCount: number;
}

const NAV_ITEMS = [
  { id: "dashboard", icon: LayoutDashboard, label: "Tableau de bord" },
  { id: "products", icon: Package, label: "Produits" },
  { id: "orders", icon: ShoppingCart, label: "Commandes" },
  { id: "customers", icon: Users, label: "Clients" },
  { id: "promos", icon: Tag, label: "Promotions" },
  { id: "settings", icon: Settings, label: "Réglages" },
];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");

  const [stats, setStats] = useState<Stats>({
    totalRevenue: 0,
    ordersCount: 0,
    activeProducts: 0,
    totalProducts: 0,
    customersCount: 0,
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // Product modal state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    compareAtPrice: "",
    description: "",
    imageUrl: "",
    isNew: false,
    isFeatured: false,
    isActive: true,
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, prodRes, ordRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/products"),
        fetch("/api/admin/orders"),
      ]);
      if (statsRes.ok) setStats(await statsRes.json());
      if (prodRes.ok) {
        const data = await prodRes.json();
        setProducts(data.products || []);
      }
      if (ordRes.ok) {
        const data = await ordRes.json();
        setOrders(data.orders || []);
      }
    } catch (err) {
      console.error("Erreur chargement admin:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) {
          setAuthenticated(true);
          loadData();
        }
      })
      .finally(() => setCheckingAuth(false));
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      loadData();
    } else {
      setAuthError("Mot de passe incorrect");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPassword("");
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      price: "",
      compareAtPrice: "",
      description: "",
      imageUrl: "",
      isNew: false,
      isFeatured: false,
      isActive: true,
    });
    setShowProductModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: String(product.price),
      compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : "",
      description: product.description || "",
      imageUrl: product.images?.[0] || "",
      isNew: Boolean(product.isNew),
      isFeatured: Boolean(product.isFeatured),
      isActive: product.isActive !== false,
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...(editingProduct ? { id: editingProduct.id } : {}),
      name: formData.name,
      price: Number(formData.price),
      compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : null,
      description: formData.description,
      images: formData.imageUrl ? [formData.imageUrl] : [],
      isNew: formData.isNew,
      isFeatured: formData.isFeatured,
      isActive: formData.isActive,
    };

    const res = await fetch("/api/admin/products", {
      method: editingProduct ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setShowProductModal(false);
      loadData();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Supprimer ce produit définitivement ?")) return;
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) loadData();
  };

  const handleUpdateOrderStatus = async (id: string, status: string) => {
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) loadData();
  };

  if (checkingAuth) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-forge-black text-white">
        <p className="text-xs tracking-widest uppercase text-forge-gray">Chargement...</p>
      </main>
    );
  }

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
              <span className="font-heading font-black text-2xl text-white">EDF</span>
            </div>
            <h1 className="font-heading font-bold text-lg tracking-[0.15em] text-white">
              ADMINISTRATION
            </h1>
            <p className="text-forge-gray text-xs mt-2">
              Connecte-toi pour gérer la boutique
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe admin"
              className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
            />
            {authError && (
              <p className="text-red-400 text-xs text-center">{authError}</p>
            )}
            <button type="submit" className="btn-forge btn-forge-primary w-full">
              CONNEXION
            </button>
          </form>
        </motion.div>
      </main>
    );
  }

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-forge-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-forge-iron/20 bg-forge-graphite/40 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 border border-forge-iron flex items-center justify-center">
              <span className="font-heading font-black text-sm">EDF</span>
            </div>
            <div>
              <p className="font-heading font-bold text-xs tracking-widest">ESPRIT DE FER</p>
              <p className="text-[10px] text-forge-gray">Admin Panel</p>
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs tracking-wider uppercase transition-colors ${
                    isActive
                      ? "bg-ember text-white font-semibold"
                      : "text-forge-gray hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 text-xs tracking-wider uppercase text-forge-gray hover:text-red-400 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Déconnexion
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-heading font-bold text-2xl tracking-wider uppercase">
            {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
          </h1>
          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 border border-forge-iron/40 text-xs uppercase tracking-wider hover:border-white transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Actualiser
          </button>
        </div>

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-forge-graphite/60 border border-forge-iron/20 p-5">
                <div className="flex items-center justify-between text-forge-gray mb-2">
                  <span className="text-xs uppercase tracking-wider">Ventes totales</span>
                  <TrendingUp className="w-4 h-4 text-ember" />
                </div>
                <p className="font-heading font-bold text-2xl">
                  {formatPrice(stats.totalRevenue)}
                </p>
              </div>
              <div className="bg-forge-graphite/60 border border-forge-iron/20 p-5">
                <div className="flex items-center justify-between text-forge-gray mb-2">
                  <span className="text-xs uppercase tracking-wider">Commandes</span>
                  <ShoppingCart className="w-4 h-4 text-ember" />
                </div>
                <p className="font-heading font-bold text-2xl">{stats.ordersCount}</p>
              </div>
              <div className="bg-forge-graphite/60 border border-forge-iron/20 p-5">
                <div className="flex items-center justify-between text-forge-gray mb-2">
                  <span className="text-xs uppercase tracking-wider">Produits actifs</span>
                  <Package className="w-4 h-4 text-ember" />
                </div>
                <p className="font-heading font-bold text-2xl">
                  {stats.activeProducts} / {stats.totalProducts}
                </p>
              </div>
              <div className="bg-forge-graphite/60 border border-forge-iron/20 p-5">
                <div className="flex items-center justify-between text-forge-gray mb-2">
                  <span className="text-xs uppercase tracking-wider">Clients</span>
                  <Users className="w-4 h-4 text-ember" />
                </div>
                <p className="font-heading font-bold text-2xl">{stats.customersCount}</p>
              </div>
            </div>

            <div className="bg-forge-graphite/40 border border-forge-iron/20 p-6">
              <h2 className="font-heading font-bold text-sm uppercase tracking-widest mb-4">
                Dernières commandes
              </h2>
              {orders.length === 0 ? (
                <p className="text-xs text-forge-gray">Aucune commande enregistrée pour le moment.</p>
              ) : (
                <div className="space-y-3">
                  {orders.slice(0, 5).map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between py-2 border-b border-forge-iron/10 text-xs"
                    >
                      <span>{order.customer_name || order.customer_email || order.id}</span>
                      <span className="text-forge-gray">{order.status || "pending"}</span>
                      <span className="font-semibold">{formatPrice(Number(order.total || 0))}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-forge-gray" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un produit..."
                  className="w-full bg-forge-graphite border border-forge-iron/30 pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-ember"
                />
              </div>
              <button
                onClick={openCreateModal}
                className="btn-forge btn-forge-primary flex items-center gap-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                Nouveau produit
              </button>
            </div>

            <div className="bg-forge-graphite/40 border border-forge-iron/20 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-forge-iron/20 text-forge-gray uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Produit</th>
                    <th className="p-4">Prix</th>
                    <th className="p-4">Statut</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forge-iron/10">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-white/5">
                      <td className="p-4 font-medium">{product.name}</td>
                      <td className="p-4">{formatPrice(Number(product.price))}</td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] uppercase ${
                            product.isActive !== false
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {product.isActive !== false ? "Actif" : "Inactif"}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-1.5 text-forge-gray hover:text-white"
                          title="Modifier"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-1.5 text-forge-gray hover:text-red-400"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="bg-forge-graphite/40 border border-forge-iron/20 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-forge-iron/20 text-forge-gray uppercase tracking-wider">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Client</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forge-iron/10">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-forge-gray">
                      Aucune commande trouvée.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5">
                      <td className="p-4 font-mono">{order.id}</td>
                      <td className="p-4">{order.customer_name || order.customer_email || "—"}</td>
                      <td className="p-4">{formatPrice(Number(order.total || 0))}</td>
                      <td className="p-4">
                        <select
                          value={order.status || "pending"}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="bg-forge-black border border-forge-iron/40 px-2 py-1 text-xs text-white"
                        >
                          <option value="pending">En attente</option>
                          <option value="confirmed">Confirmée</option>
                          <option value="shipped">Expédiée</option>
                          <option value="delivered">Livrée</option>
                          <option value="cancelled">Annulée</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* OTHER TABS */}
        {(activeTab === "customers" || activeTab === "promos" || activeTab === "settings") && (
          <div className="bg-forge-graphite/40 border border-forge-iron/20 p-6 text-xs text-forge-gray">
            Section <span className="text-white uppercase">{activeTab}</span> prête pour extension.
          </div>
        )}
      </main>

      {/* PRODUCT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-forge-graphite border border-forge-iron/40 w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-sm uppercase tracking-widest">
                {editingProduct ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button onClick={() => setShowProductModal(false)} className="text-forge-gray hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Nom du produit"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-forge-black border border-forge-iron/30 px-3 py-2 text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  required
                  placeholder="Prix (FCFA)"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full bg-forge-black border border-forge-iron/30 px-3 py-2 text-white"
                />
                <input
                  type="number"
                  placeholder="Prix barré (optionnel)"
                  value={formData.compareAtPrice}
                  onChange={(e) => setFormData({ ...formData, compareAtPrice: e.target.value })}
                  className="w-full bg-forge-black border border-forge-iron/30 px-3 py-2 text-white"
                />
              </div>
              <input
                type="text"
                placeholder="URL de l'image"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full bg-forge-black border border-forge-iron/30 px-3 py-2 text-white"
              />
              <textarea
                rows={3}
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-forge-black border border-forge-iron/30 px-3 py-2 text-white"
              />
              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                  Actif
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isNew}
                    onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                  />
                  Nouveau
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  />
                  Vedette
                </label>
              </div>
              <button type="submit" className="btn-forge btn-forge-primary w-full mt-2">
                {editingProduct ? "ENREGISTRER" : "CRÉER LE PRODUIT"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
