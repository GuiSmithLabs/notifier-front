export const ROUTES = {
  home: "/dashboard/",
  login: "/login/",
  dashboard: "/dashboard/",
} as const;

// Chave de tradução do rótulo de cada segmento de URL, usada nos breadcrumbs
export const SEGMENT_LABEL_KEYS: Record<string, string> = {
  dashboard: "nav.dashboard",
};
