"use client";

import Link from "next/link";
import { Globe, Share2, ExternalLink, MessageCircle, ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = {
  BOUTIQUE: [
    { label: "Tout voir", href: "/boutique" },
    { label: "Nouveautés", href: "/boutique?filter=new" },
    { label: "Collections", href: "/collections" },
    { label: "Éditions limitées", href: "/boutique?filter=limited" },
  ],
  AIDE: [
    { label: "Guide des tailles", href: "/guide-tailles" },
    { label: "Livraison & Retours", href: "/livraison" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  MARQUE: [
    { label: "Notre esprit", href: "/notre-esprit" },
    { label: "Lookbook", href: "/lookbook" },
    { label: "CGV", href: "/cgv" },
    { label: "Confidentialité", href: "/confidentialite" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-forge-dark border-t border-white/5">
      {/* ─── Newsletter Banner ────────────────────────── */}
      <div className="border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="heading-md mb-2">RESTE FORGÉ</h3>
            <p className="text-forge-silver text-sm max-w-md">
              Sois le premier à découvrir les drops, les éditions limitées et les
              offres exclusives.
            </p>
          </div>
          <form className="flex w-full md:w-auto gap-0" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="ton@email.com"
              className="flex-1 md:w-72 bg-forge-graphite border border-forge-iron/50 border-r-0 px-5 py-3.5 text-sm text-white placeholder:text-forge-gray focus:outline-none focus:border-ember transition-colors"
            />
            <button
              type="submit"
              className="btn-forge btn-forge-primary px-6 py-3.5 text-xs"
            >
              S&apos;INSCRIRE
            </button>
          </form>
        </div>
      </div>

      {/* ─── Main Footer ──────────────────────────────── */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-6">
              <div className="w-14 h-14 border border-forge-iron flex items-center justify-center mb-4">
                <span className="font-heading font-black text-lg tracking-[0.15em]">
                  EDF
                </span>
              </div>
              <p className="font-heading font-black text-sm tracking-[0.3em]">
                ESPRIT DE FER
              </p>
              <p className="text-[10px] tracking-[0.35em] text-forge-silver mt-1">
                FORGÉ, PAS FABRIQUÉ.
              </p>
            </div>
            <div className="flex gap-3">
              {[
                { icon: Globe, label: "Instagram" },
                { icon: Share2, label: "TikTok" },
                { icon: ExternalLink, label: "YouTube" },
                { icon: MessageCircle, label: "WhatsApp" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 border border-forge-iron/50 flex items-center justify-center text-forge-silver hover:text-ember hover:border-ember/30 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[11px] font-semibold tracking-[0.2em] text-forge-light mb-6">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-forge-silver hover:text-ember transition-colors duration-300 flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Bottom Bar ──────────────────────────────── */}
      <div className="border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-forge-gray tracking-wide">
          <p>© {new Date().getFullYear()} ESPRIT DE FER. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span>Paiements sécurisés :</span>
            <span className="text-forge-silver">Wave • Orange Money • Visa • Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}