"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-forge-graphite">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(232,93,42,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-16 h-16 border border-ember/30 flex items-center justify-center mx-auto mb-6">
            <span className="font-heading font-black text-2xl text-ember">
              EDF
            </span>
          </div>
          <h2 className="heading-md mb-4">REJOINS LA FORGE</h2>
          <p className="text-forge-silver text-sm mb-8">
            Sois le premier à savoir. Drops, éditions limitées, codes promo
            exclusifs — tout arrive dans ta boîte mail.
          </p>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-ember"
            >
              <CheckCircle size={20} />
              <span className="text-sm font-semibold">
                Bienvenue dans la tribu 🔥
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ton@email.com"
                className="flex-1 bg-forge-dark border border-forge-iron/50 border-r-0 px-5 py-4 text-sm text-white placeholder:text-forge-gray focus:outline-none focus:border-ember transition-colors"
                required
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-forge btn-forge-primary px-6 py-4"
              >
                {status === "loading" ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="text-red-400 text-xs mt-3">
              Une erreur est survenue. Réessaie.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}