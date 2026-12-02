"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="min-h-screen pt-24">
        <section className="max-w-[1200px] mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <span className="text-[10px] tracking-[0.3em] text-ember font-semibold">
              CONTACT
            </span>
            <h1 className="heading-lg mt-3">PARLE-NOUS</h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-8">
              <p className="text-forge-silver leading-relaxed">
                Une question sur une taille, une commande, ou juste envie de
                discuter ? On est là pour toi. Réponse garantie sous 24h.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: MessageCircle,
                    label: "WhatsApp",
                    value: "+221 77 XXX XX XX",
                    href: "https://wa.me/221771234567",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "contact@espritdefer.sn",
                    href: "mailto:contact@espritdefer.sn",
                  },
                  {
                    icon: MapPin,
                    label: "Atelier",
                    value: "Dakar, Sénégal",
                    href: "#",
                  },
                  {
                    icon: Phone,
                    label: "Téléphone",
                    value: "+221 77 XXX XX XX",
                    href: "tel:+221771234567",
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 border border-forge-iron/30 flex items-center justify-center group-hover:border-ember/30 transition-colors">
                      <Icon size={18} className="text-ember" />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.15em] text-forge-gray">
                        {label.toUpperCase()}
                      </p>
                      <p className="text-sm text-forge-light group-hover:text-ember transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <Send size={32} className="text-ember mx-auto mb-4" />
                  <h3 className="heading-md mb-3">MESSAGE ENVOYÉ</h3>
                  <p className="text-forge-silver">
                    On te répond sous 24h. Promis. 🔥
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                        NOM
                      </label>
                      <input className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember" />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      SUJET
                    </label>
                    <input className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember" />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.15em] text-forge-gray block mb-2">
                      MESSAGE
                    </label>
                    <textarea
                      rows={6}
                      className="w-full bg-forge-graphite border border-forge-iron/30 px-4 py-3 text-sm text-white focus:outline-none focus:border-ember resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-forge btn-forge-primary w-full"
                  >
                    ENVOYER
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}