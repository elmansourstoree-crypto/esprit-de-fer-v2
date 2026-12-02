"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Flame, Shield, Globe, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";

const VALUES = [
  {
    icon: Flame,
    title: "FORCE IGNÉE",
    text: "Chaque pièce est née du feu. Nous puisons dans l'énergie brute de la forge pour créer des vêtements qui refusent de se briser.",
  },
  {
    icon: Shield,
    title: "DISCIPLINE",
    text: "Pas de raccourcis, pas de compromis. Nos standards sont aussi élevés que tes ambitions. La qualité n'est pas négociable.",
  },
  {
    icon: Globe,
    title: "HÉRITAGE AFRICAIN",
    text: "L'Afrique a inventé la forge. Nous portons cet héritage dans chaque couture, dans chaque fibre, dans chaque choix.",
  },
  {
    icon: Heart,
    title: "COMMUNAUTÉ",
    text: "ESPRIT DE FER n'est pas qu'une marque — c'est une tribu. Ceux qui portent nos pièces partagent la même flamme intérieure.",
  },
];

export default function NotreEspritPage() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-forge-black">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(232,93,42,0.12) 0%, transparent 70%)",
              }}
            />
          </div>
          <div className="relative z-10 max-w-[1000px] mx-auto px-4 md:px-6 text-center pt-20">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] tracking-[0.4em] text-ember font-semibold"
            >
              NOTRE ESPRIT
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="heading-xl mt-6"
            >
              FORGÉ EN <span className="text-ember-glow">AFRIQUE</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-forge-silver text-lg max-w-2xl mx-auto mt-8"
            >
              Nous sommes nés du feu et de la terre. Notre histoire est celle
              d&apos;un continent qui a inventé la métallurgie, et d&apos;une
              génération qui refuse de se conformer.
            </motion.p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 md:py-32">
          <div className="max-w-[1000px] mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
                  L&apos;ORIGINE
                </span>
                <h2 className="heading-md mt-4 mb-6">
                  NÉS DU FEU, BÂTIS PAR LA DISCIPLINE
                </h2>
                <div className="space-y-4 text-forge-silver leading-relaxed">
                  <p>
                    ESPRIT DE FER est né à Dakar, dans un atelier où le coton
                    se coupe comme le fer se forge : avec précision, patience et
                    passion.
                  </p>
                  <p>
                    Nous avons grandi fatigués des marques qui vendent du vide
                    emballé en hype. Nous voulions des vêtements qui ont du
                    poids — au sens propre comme au figuré.
                  </p>
                  <p>
                    Chaque pièce est conçue pour durer, pensée pour inspirer,
                    fabriquée pour ceux qui avancent sans regarder en arrière.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="aspect-square bg-forge-graphite border border-white/5 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="w-32 h-32 border border-forge-iron/20 flex items-center justify-center mx-auto">
                    <span className="font-heading font-black text-5xl text-forge-iron/20">
                      EDF
                    </span>
                  </div>
                  <p className="text-[9px] tracking-[0.3em] text-forge-iron/30 mt-4">
                    [VOTRE IMAGE ICI]
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-32 bg-forge-dark">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
                NOS PILIERS
              </span>
              <h2 className="heading-lg mt-3">CE EN QUOI NOUS CROYONS</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((val, i) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-forge p-8 text-center"
                >
                  <div className="w-14 h-14 border border-ember/20 flex items-center justify-center mx-auto mb-5">
                    <val.icon size={24} className="text-ember" />
                  </div>
                  <h3 className="text-sm font-heading font-bold tracking-[0.15em] mb-3">
                    {val.title}
                  </h3>
                  <p className="text-forge-silver text-sm leading-relaxed">
                    {val.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32 text-center">
          <div className="max-w-xl mx-auto px-4">
            <h2 className="heading-lg mb-6">
              PRÊT À ÊTRE <span className="text-ember">FORGÉ</span> ?
            </h2>
            <Link
              href="/boutique"
              className="btn-forge btn-forge-primary inline-flex"
            >
              DÉCOUVRIR LA COLLECTION
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}