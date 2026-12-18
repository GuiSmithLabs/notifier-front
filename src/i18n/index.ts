import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enUS from "./locales/en-US.json";
import ptBR from "./locales/pt-BR.json";

export const DEFAULT_LANGUAGE = "pt-BR";

// Inicia sempre em pt-BR para que o HTML estático e a hidratação coincidam;
// o idioma do navegador é aplicado depois da hidratação (ver Providers).
if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { "pt-BR": { translation: ptBR }, "en-US": { translation: enUS } },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false },
  });
}

export const detectBrowserLanguage = (navigatorLanguage: string): string =>
  navigatorLanguage.toLowerCase().startsWith("en") ? "en-US" : DEFAULT_LANGUAGE;

export default i18n;
