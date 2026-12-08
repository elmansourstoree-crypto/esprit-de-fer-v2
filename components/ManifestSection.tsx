"use client";

import { motion } from "framer-motion";

export default function ManifestSection() {
  return (
    <section className="relative py-24 md:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-forge-black">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(232,93,42,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1000px] mx-auto px-4 md:px-6 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] tracking-[0.4em] text-ember font-semibold"
        >
          NOTRE MANIFESTE
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="heading-xl mt-8 mb-10"
        >
          LE FEU QUI ME FORGE{" "}
          <span className="text-ember-glow">ME RENFORCE</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="space-y-6 text-forge-silver text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
        >
          <p>
            ESPRIT DE FER n&apos;est pas une marque de vêtements. C&apos;est un
            état d&apos;esprit. Chaque pièce est forgée dans la discipline,
            tempérée par la résilience, et polie par l&apos;ambition.
          </p>
          <p>
            Nous venons d&apos;un continent qui a inventé la forge. Nous
            portons cet héritage — pas comme un souvenir, mais comme une
            arme.
          </p>
          <p className="text-forge-white font-semibold text-xl md:text-2xl">
            Tu n&apos;es pas fabriqué en série. Tu es forgé.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row gap-8 justify-center items-center"
        >
          {[
            { value: "100%", label: "Forgé au Sénégal" },
            { value: "350gsm+", label: "Coton premium" },
            { value: "200+", label: "Éditions limitées" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-black text-ember">
                {stat.value}
              </div>
              <div className="text-[10px] tracking-[0.2em] text-forge-gray mt-1 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}