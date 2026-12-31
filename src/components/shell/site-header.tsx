import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { site } from "@content/site";
import { MobileNav } from "@/components/shell/mobile-nav";
import { Container } from "@/components/ui/container";
import { navigationItems } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <header>
      <div className="border-b border-white/10 bg-surface">
        <Container className="flex min-h-10 items-center justify-between gap-4 py-2 text-[10px] uppercase tracking-[0.13em] text-muted-foreground">
          <p>
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
            Energy &amp; industrial technology
          </p>
          <a
            href={`mailto:${site.contact.email}`}
            className="hidden transition-colors hover:text-primary sm:inline-flex sm:items-center sm:gap-1"
          >
            Corporate enquiries <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </Container>
      </div>
      <div className="border-b border-white/10">
        <Container className="flex min-h-20 items-center justify-between gap-3 sm:gap-6">
          <Link
            id="site-home"
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label={`${site.displayName} home`}
          >
            <Image
              src={site.logo.src}
              alt=""
              width={52}
              height={52}
              priority
              className="h-11 w-11 sm:h-[52px] sm:w-[52px]"
            />
            <span className="text-xs font-semibold uppercase leading-relaxed tracking-[0.16em]">
              {site.wordmark.firstLine}
              <span className="block text-[9px] font-medium tracking-[0.2em] text-muted-foreground">
                {site.wordmark.secondLine}
              </span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <MobileNav />
        </Container>
      </div>
    </header>
  );
}
