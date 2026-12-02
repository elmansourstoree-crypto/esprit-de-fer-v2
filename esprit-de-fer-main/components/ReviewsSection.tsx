"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Mamadou D.",
    location: "Dakar",
    rating: 5,
    text: "Le hoodie le plus lourd et confortable que j'ai jamais porté. Ça sent la qualité à chaque couture.",
    product: "Forge Hoodie",
  },
  {
    name: "Fatou S.",
    location: "Paris",
    rating: 5,
    text: "Après 20 lavages, le tee est toujours comme neuf. Le coton est incroyablement doux mais structuré.",
    product: "Acier Tee",
  },
  {
    name: "Awa B.",
    location: "Thiès",
    rating: 5,
    text: "La veste coupe-vent est légère mais solide. J'ai couru sous la pluie et j'étais sèche. Détail fou !",
    product: "Titane Veste",
  },
  {
    name: "Cheikh M.",
    location: "Saint-Louis",
    rating: 5,
    text: "J'ai eu le numéro 47/200 du Braise Hoodie. Les détails orange sont sublimes. Pièce collector.",
    product: "Braise Hoodie",
  },
];

export default function ReviewsSection() {
  return (
    <section className="relative py-20 md:py-32 bg-forge-dark">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
            AVIS VÉRIFIÉS
          </span>
          <h2 className="heading-lg mt-3">LA TRIBU PARLE</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-forge p-6 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="fill-ember text-ember"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-forge-light leading-relaxed flex-1">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-forge-steel flex items-center justify-center">
                    <span className="text-[10px] font-bold text-forge-silver">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-forge-light">
                      {review.name}
                    </p>
                    <p className="text-[10px] text-forge-gray">
                      {review.location} · {review.product}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}