"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phone =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9+]/g, "") ||
    "221771234567";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(
    "🔥 Salut ESPRIT DE FER ! J'ai une question."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:scale-110 transition-all duration-300"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={24} className="text-white fill-white" />
    </a>
  );
}