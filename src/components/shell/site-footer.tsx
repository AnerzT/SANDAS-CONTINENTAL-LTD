import Link from "next/link";

import { site } from "@content/site";
import { CopyrightYear } from "@/components/shell/copyright-year";
import { Container, EditorialGrid } from "@/components/ui/container";
import { getVerifiedRc } from "@/lib/company";
import { navigationItems, supportingNavigationItems } from "@/lib/navigation";

const linkStyle = "transition-colors hover:text-primary";

export function SiteFooter() {
  const rc = getVerifiedRc(site.registration.rc, site.complianceBadges);

  return (
    <footer className="border-t border-white/10 bg-surface">
      <Container className="pb-28 pt-16 sm:pb-24 sm:pt-20">
        <EditorialGrid className="gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="font-serif text-3xl">{site.legalName}</p>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Energy &amp; industrial technology.
              <br />
              {site.contact.location}
            </p>
            {rc && (
              <p className="mt-4 text-sm text-muted-foreground">CAC RC: {rc}</p>
            )}
          </div>
          <div className="col-span-6 md:col-span-2">
            <h2 className="text-label font-medium uppercase text-primary">
              Explore
            </h2>
            <nav aria-label="Sitemap" className="mt-5">
              <ul className="space-y-3 text-sm text-muted-foreground">
                {[...navigationItems, ...supportingNavigationItems].map(
                  (item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkStyle}>
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          </div>
          <div className="col-span-6 md:col-span-2">
            <h2 className="text-label font-medium uppercase text-primary">
              Connect
            </h2>
            {site.socialLinks.length > 0 ? (
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {site.socialLinks.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} className={linkStyle}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                Social profiles to be confirmed.
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-3">
            <h2 className="text-label font-medium uppercase text-primary">
              Corporate contact
            </h2>
            <ul className="mt-5 space-y-3 break-words text-sm text-muted-foreground">
              <li>
                <a href={`mailto:${site.contact.email}`} className={linkStyle}>
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.contact.phone}`} className={linkStyle}>
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={site.website} className={linkStyle}>
                  {new URL(site.website).hostname}
                </a>
              </li>
            </ul>
          </div>
        </EditorialGrid>
        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 text-xs leading-6 text-muted-foreground md:flex-row md:justify-between md:gap-8">
          <p>
            &copy; <CopyrightYear initialYear={new Date().getFullYear()} />{" "}
            {site.legalName}
          </p>
          <p>
            <Link
              href={`/products/${site.flagship.slug}`}
              className={linkStyle}
            >
              {site.flagship.name}
            </Link>{" "}
            is a product of {site.legalName}
          </p>
        </div>
      </Container>
    </footer>
  );
}
