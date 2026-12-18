"use client";

import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGE_STORAGE_KEY, otherLanguage } from "@/i18n";

// Alterna entre pt-BR e en-US e guarda a escolha no navegador
export function useLanguage() {
  const { i18n } = useTranslation();

  const toggle = useCallback(() => {
    const next = otherLanguage(i18n.language);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    void i18n.changeLanguage(next);
  }, [i18n]);

  return { language: i18n.language, toggle };
}
