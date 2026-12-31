import type { ComplianceBadge } from "@content/site";

export function getVerifiedRc(
  rc: string | null,
  badges: readonly ComplianceBadge[],
): string | null {
  return getVerifiedNumber(rc, "company-registration", badges);
}

export function getVerifiedTin(
  tin: string | null,
  badges: readonly ComplianceBadge[],
): string | null {
  return getVerifiedNumber(tin, "tax-identification", badges);
}

function getVerifiedNumber(
  value: string | null,
  id: string,
  badges: readonly ComplianceBadge[],
): string | null {
  return value &&
    badges.some((badge) => badge.id === id && badge.status === "verified")
    ? value
    : null;
}
