"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { I18nextProvider } from "react-i18next";
import i18n, { detectBrowserLanguage } from "@/i18n";
import { SessionProvider } from "@/hooks/use-session";
import { theme } from "@/lib/theme";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    void i18n.changeLanguage(detectBrowserLanguage(navigator.language));
  }, []);

  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <I18nextProvider i18n={i18n}>
          <SessionProvider>{children}</SessionProvider>
        </I18nextProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
