"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { MessageCircle, Phone } from "lucide-react";

export function WhatsAppButton({
  phone,
  whatsappUrl,
}: {
  phone: string;
  whatsappUrl: string;
}) {
  return (
    <Dialog.Root modal={false}>
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-6">
        <Dialog.Content className="absolute bottom-full right-0 mb-3 max-h-[calc(100dvh-6rem)] w-[min(18rem,calc(100vw-3.5rem))] overflow-y-auto border border-border bg-card p-5 text-foreground shadow-glow">
          <Dialog.Title className="font-serif text-2xl">
            Contact Sandas
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-muted-foreground">
            Choose how you would like to reach us.
          </Dialog.Description>
          <div className="mt-4 space-y-2">
            <Dialog.Close asChild>
              <a
                href={`tel:${phone}`}
                className="flex min-h-14 items-center gap-3 border border-border px-4 py-3 text-sm transition-colors hover:border-primary hover:bg-surface motion-reduce:transition-none"
              >
                <Phone
                  aria-hidden="true"
                  size={19}
                  className="shrink-0 text-primary"
                />
                <span>
                  <span className="block font-medium">Call us</span>
                  <span className="block text-muted-foreground">{phone}</span>
                </span>
              </a>
            </Dialog.Close>
            <Dialog.Close asChild>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp (opens in a new tab)"
                className="flex min-h-14 items-center gap-3 border border-border px-4 py-3 text-sm font-medium transition-colors hover:border-primary hover:bg-surface motion-reduce:transition-none"
              >
                <MessageCircle
                  aria-hidden="true"
                  size={19}
                  className="shrink-0 text-primary"
                />
                Chat on WhatsApp
              </a>
            </Dialog.Close>
          </div>
        </Dialog.Content>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Contact us by phone or WhatsApp"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow transition-colors hover:bg-primary/85 motion-reduce:transition-none"
          >
            <MessageCircle aria-hidden="true" size={21} />
          </button>
        </Dialog.Trigger>
      </div>
    </Dialog.Root>
  );
}
