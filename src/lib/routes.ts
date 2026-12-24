export const ROUTES = {
  home: "/dashboard/",
  login: "/login/",
  dashboard: "/dashboard/",
  users: "/users/",
  newUser: "/users/new/",
  editUser: (id: string) => `/users/edit/?id=${encodeURIComponent(id)}`,
  projects: "/projects/",
  newProject: "/projects/new/",
  editProject: (id: string) => `/projects/edit/?id=${encodeURIComponent(id)}`,
} as const;

// Chave de tradução do rótulo de cada segmento de URL, usada nos breadcrumbs
export const SEGMENT_LABEL_KEYS: Record<string, string> = {
  dashboard: "nav.dashboard",
  users: "nav.users",
  projects: "nav.projects",
  new: "common.newBreadcrumb",
  edit: "common.editBreadcrumb",
};
