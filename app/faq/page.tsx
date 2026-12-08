"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const FAQ_ITEMS = [
  {
    q: "Quels sont les délais de livraison ?",
    a: "Dakar : 24-48h. Autres régions du Sénégal : 3-7 jours ouvrés. International (diaspora) : 7-15 jours ouvrés. Tu recevras un numéro de suivi par WhatsApp ou SMS.",
  },
  {
    q: "Comment choisir ma taille ?",
    a: "Consulte le guide des tailles sur chaque fiche produit. Nos coupes sont oversize — si tu hésites entre deux tailles, prends la plus petite. En cas de doute, écris-nous sur WhatsApp.",
  },
  {
    q: "Quels modes de paiement acceptez-vous ?",
    a: "Wave, Orange Money, carte bancaire (Visa / Mastercard) et paiement à la livraison (uniquement à Dakar). Tous les paiements en ligne sont sécurisés.",
  },
  {
    q: "Puis-je retourner un produit ?",
    a: "Oui, sous 14 jours après réception, à condition que le produit soit non porté, non lavé, avec ses étiquettes d'origine. Les frais de retour sont à ta charge sauf en cas de défaut.",
  },
  {
    q: "Les éditions limitées seront-elles réapprovisionnées ?",
    a: "Non. Chaque édition limitée est produite en quantité strictement définie et numérotée. Quand c'est parti, c'est parti. Inscris-toi à la newsletter pour ne rien rater.",
  },
  {
    q: "Livrez-vous à l'international ?",
    a: "Oui ! Nous livrons dans toute l'Afrique de l'Ouest, en Europe, aux USA et au Canada. Les frais et délais varient selon la destination.",
  },
  {
    q: "Comment suivre ma commande ?",
    a: "Tu recevras un SMS et/ou message WhatsApp avec ton numéro de suivi dès l'expédition. Tu peux aussi nous contacter directement sur WhatsApp.",
  },
  {
    q: "Comment fonctionne le programme de fidélité ?",
    a: "Chaque achat te rapporte des points EDF. 1 000 FCFA dépensé = 1 point. 100 points = 10% de réduction sur ta prochaine commande. Simple, efficace.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        <section className="max-w-[800px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              FAQ
            </span>
            <h1 className="heading-lg mt-3">QUESTIONS FRÉQUENTES</h1>
          </motion.div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border border-white/5 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === i ? null : i)
                  }
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-forge-graphite/50 transition-colors"
                >
                  <span className="text-sm font-semibold text-forge-light pr-4">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-forge-silver flex-shrink-0 transition-transform ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-sm text-forge-silver leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}