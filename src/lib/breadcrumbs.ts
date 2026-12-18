import { ROUTES, SEGMENT_LABEL_KEYS } from "./routes";

export interface Crumb {
  labelKey?: string;
  // Segmento sem tradução cadastrada: exibido como veio da URL
  label?: string;
  href: string;
}

// Início + um item por segmento da URL (ex.: /projects/detail -> Início > Projetos > Detalhe)
export function buildBreadcrumbs(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ labelKey: "nav.home", href: ROUTES.home }];

  segments.forEach((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}/`;
    const labelKey = SEGMENT_LABEL_KEYS[segment];
    crumbs.push(labelKey ? { labelKey, href } : { label: segment, href });
  });

  // O primeiro segmento já é a própria página inicial; evita "Início > Painel" duplicado
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return normalized === ROUTES.home ? [crumbs[1]] : crumbs;
}
