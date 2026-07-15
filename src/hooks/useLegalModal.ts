"use client";

import { useCallback, useEffect, useState } from "react";
import {
  isLegalModalId,
  parseLegalModalId,
  type LegalModalId,
} from "@/lib/legal";

export function useLegalModal() {
  const [activePage, setActivePage] = useState<LegalModalId | null>(null);

  const openLegal = useCallback((modalId: string) => {
    if (isLegalModalId(modalId)) {
      setActivePage(modalId);
    }
  }, []);

  const closeLegal = useCallback(() => {
    setActivePage(null);
  }, []);

  useEffect(() => {
    if (!activePage) return undefined;

    document.body.classList.add("modal-open");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLegal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePage, closeLegal]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const modalId = parseLegalModalId(href);
      if (!modalId) return;

      event.preventDefault();
      event.stopPropagation();
      openLegal(modalId);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [openLegal]);

  return { activePage, openLegal, closeLegal };
}
