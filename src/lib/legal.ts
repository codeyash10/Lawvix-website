export const LEGAL_MODAL_IDS = [
  "privacy-policy",
  "terms-and-conditions",
] as const;

export type LegalModalId = (typeof LEGAL_MODAL_IDS)[number];

export function isLegalModalId(value: string): value is LegalModalId {
  return (LEGAL_MODAL_IDS as readonly string[]).includes(value);
}

export function getLegalModalHref(modalId: LegalModalId) {
  return `#legal-${modalId}`;
}

export function parseLegalModalId(href: string): LegalModalId | null {
  if (!href.startsWith("#legal-")) return null;
  const id = href.slice("#legal-".length);
  return isLegalModalId(id) ? id : null;
}
