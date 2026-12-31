import { MessageCircle } from "lucide-react";

import { getWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sandas on WhatsApp (opens in a new tab)"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-glow transition-colors hover:bg-primary/85 motion-reduce:transition-none sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-6"
    >
      <MessageCircle aria-hidden="true" size={19} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
