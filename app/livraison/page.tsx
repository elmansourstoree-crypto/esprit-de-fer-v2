"use client";

import { motion } from "framer-motion";
import { Truck, Clock, Globe, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const ZONES = [
  {
    zone: "Dakar",
    delay: "24-48h",
    cost: "2 000 FCFA",
    icon: MapPin,
    details: "Livraison à domicile par coursier. Paiement à la livraison disponible.",
  },
  {
    zone: "Thiès, Saint-Louis, Kaolack",
    delay: "48-72h",
    cost: "3 000 – 4 000 FCFA",
    icon: Truck,
    details: "Expédition par transporteur partenaire. Suivi WhatsApp disponible.",
  },
  {
    zone: "Autres régions du Sénégal",
    delay: "3-7 jours",
    cost: "4 000 – 5 000 FCFA",
    icon: Truck,
    details: "Ziguinchor, Tambacounda, Kolda, etc. Livraison en point relais possible.",
  },
  {
    zone: "International (diaspora)",
    delay: "7-15 jours",
    cost: "15 000 FCFA",
    icon: Globe,
    details: "France, USA, Canada, Italie, Espagne... Colis assuré avec numéro de suivi.",
  },
];

export default function LivraisonPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        <section className="max-w-[1000px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              LIVRAISON
            </span>
            <h1 className="heading-lg mt-3">LIVRAISON & RETOURS</h1>
          </motion.div>

          <div className="space-y-6 mb-16">
            {ZONES.map((zone, i) => (
              <motion.div
                key={zone.zone}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-forge p-6 flex flex-col md:flex-row gap-6"
              >
                <div className="w-12 h-12 border border-ember/20 flex items-center justify-center flex-shrink-0">
                  <zone.icon size={20} className="text-ember" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold tracking-wide mb-1">
                    {zone.zone}
                  </h3>
                  <p className="text-forge-silver text-sm mb-2">
                    {zone.details}
                  </p>
                  <div className="flex gap-6 text-xs">
                    <span className="text-forge-gray">
                      <Clock size={12} className="inline mr-1" />
                      {zone.delay}
                    </span>
                    <span className="text-ember font-semibold">
                      {zone.cost}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-12">
            <h2 className="heading-md mb-6">RETOURS & ÉCHANGES</h2>
            <div className="space-y-4 text-forge-silver text-sm leading-relaxed">
              <p>
                Tu as <strong className="text-forge-white">14 jours</strong>{" "}
                après réception pour retourner un produit. Le doit être non
                porté, non lavé, avec ses étiquettes d&apos;origine.
              </p>
              <p>
                <strong className="text-forge-white">Comment faire :</strong>{" "}
                Envoie-nous un message sur WhatsApp avec ton numéro de commande
                et le motif du retour. On te guide ensuite.
              </p>
              <p>
                <strong className="text-forge-white">Frais :</strong> Les frais
                de retour sont à ta charge, sauf en cas de défaut du produit ou
                d&apos;erreur de notre part.
              </p>
              <p>
                <strong className="text-forge-white">Délai de remboursement :</strong>{" "}
                Sous 7 jours ouvrés après réception du retour, sur le même moyen
                de paiement.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}