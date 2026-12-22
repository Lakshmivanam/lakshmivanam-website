import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/booking";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lakshmi vanam on WhatsApp to check availability"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-medium text-plaster shadow-soft ring-1 ring-plaster/20 transition-transform hover:-translate-y-0.5 hover:bg-forest-deep"
    >
      <MessageCircle className="h-4 w-4 text-amber-lantern" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
