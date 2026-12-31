"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navigationItems } from "@/lib/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary xl:hidden"
          aria-label="Open navigation menu"
        >
          <Menu aria-hidden="true" size={21} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Content
          className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-sm flex-col overflow-y-auto border-l border-border bg-surface p-6 shadow-card sm:p-8"
          onCloseAutoFocus={(event) => {
            if (window.matchMedia("(min-width: 1280px)").matches) {
              event.preventDefault();
              document.getElementById("site-home")?.focus();
            }
          }}
        >
          <div className="flex items-center justify-between border-b border-border pb-6">
            <Dialog.Title className="font-serif text-3xl">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Navigate the Sandas Continental website.
          </Dialog.Description>
          <nav aria-label="Mobile navigation" className="mt-6">
            <ul>
              {navigationItems.map((item, index) => (
                <li key={item.href} className="border-b border-border">
                  <Dialog.Close asChild>
                    <Link
                      href={item.href}
                      className="flex min-h-14 items-center justify-between gap-6 py-3 font-serif text-2xl transition-colors hover:text-primary"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="font-sans text-label text-muted-foreground"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
