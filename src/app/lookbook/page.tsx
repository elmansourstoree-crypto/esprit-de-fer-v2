"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";

const LOOKBOOK_ITEMS = [
  {
    title: "FORGE ORIGIN — LES ESSENTIELS",
    description: "Les pièces fondatrices qui définissent l'ADN de la marque. Noir profond, coton lourd, coupe architecturée.",
    tag: "COLLECTION PERMANENTE",
  },
  {
    title: "LA RUE COMME FORGE",
    description: "Dakar ne dort jamais. Ces looks sont faits pour ceux qui transforment chaque trottoir en podium.",
    tag: "STREET STYLE",
  },
  {
    title: "ACIER NUIT — ÉDITION NOCTURNE",
    description: "Quand la ville s'éteint, le métal brille. Réflexes, textures sombres, silhouettes nettes dans l'obscurité.",
    tag: "AUTOMNE / HIVER 2025",
  },
  {
    title: "BRAISE — CAPSULE ENFLAMMÉE",
    description: "Orange braise sur noir profond. Éditions limitées, pièces numérotées. Le feu ne s'éteint pas.",
    tag: "ÉDITION LIMITÉE",
  },
  {
    title: "LE SPORT COMME ARMURE",
    description: "Du gym à la rue, sans transition. Pieces techniques qui suivent le rythme de ceux qui ne s'arrêtent jamais.",
    tag: "SPORTSWEAR",
  },
];

export default function LookbookPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        {/* Header */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              LOOKBOOK
            </span>
            <h1 className="heading-lg mt-3">VISUELS DE FORCE</h1>
            <p className="text-forge-silver mt-4 max-w-lg">
              Plonge dans l&apos;univers visuel d&apos;ESPRIT DE FER. Chaque
              image est une déclaration.
            </p>
          </motion.div>
        </section>

        {/* Full-screen sections */}
        {LOOKBOOK_ITEMS.map((item, i) => (
          <section
            key={i}
            className="relative min-h-[70vh] md:min-h-screen flex items-center overflow-hidden"
            style={{
              background:
                i % 2 === 0
                  ? "linear-gradient(135deg, #0a0a0a 0%, #151515 50%, #0a0a0a 100%)"
                  : "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)",
            }}
          >
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                backgroundSize: "100px 100px",
              }}
            />

            <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 w-full py-20">
              <div
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                {/* Image placeholder */}
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`aspect-[4/5] bg-forge-graphite border border-white/5 flex items-center justify-center ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <div className="text-center">
                    <div className="w-20 h-20 border border-forge-iron/15 flex items-center justify-center mx-auto">
                      <span className="font-heading font-black text-3xl text-forge-iron/20">
                        EDF
                      </span>
                    </div>
                    <p className="text-[9px] tracking-[0.3em] text-forge-iron/25 mt-3">
                      [VOTRE LOOKBOOK IMAGE {i + 1}]
                    </p>
                    <p className="text-[8px] tracking-[0.2em] text-forge-iron/15 mt-1">
                      FORMAT: 1200×1500px / WEBP
                    </p>
                  </div>
                </motion.div>

                {/* Text */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={i % 2 === 1 ? "md:order-1 md:text-right" : ""}
                >
                  <span className="text-[9px] tracking-[0.3em] text-ember font-semibold">
                    {item.tag}
                  </span>
                  <h2 className="heading-lg mt-4 mb-6">{item.title}</h2>
                  <p className="text-forge-silver text-lg leading-relaxed max-w-md">
                    {item.description}
                  </p>
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}