import type { ComplianceBadge } from "@content/site";

export function getVerifiedRc(
  rc: string | null,
  badges: readonly ComplianceBadge[],
): string | null {
  return rc &&
    badges.some(
      (badge) =>
        badge.id === "company-registration" && badge.status === "verified",
    )
    ? rc
    : null;
}
