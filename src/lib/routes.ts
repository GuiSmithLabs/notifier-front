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
  smtpConfigurations: "/smtp-configurations/",
  newSmtpConfiguration: "/smtp-configurations/new/",
  editSmtpConfiguration: (id: string) => `/smtp-configurations/edit/?id=${encodeURIComponent(id)}`,
  // O projeto escolhido viaja na URL para sobreviver a recarregar e a voltar do detalhe
  smtpMessages: (projectId?: string) =>
    projectId ? `/smtp-messages/?projectId=${encodeURIComponent(projectId)}` : "/smtp-messages/",
  newSmtpMessage: (projectId?: string) =>
    projectId
      ? `/smtp-messages/new/?projectId=${encodeURIComponent(projectId)}`
      : "/smtp-messages/new/",
  smtpMessage: (id: string) => `/smtp-messages/detail/?id=${encodeURIComponent(id)}`,
} as const;

// Chave de tradução do rótulo de cada segmento de URL, usada nos breadcrumbs
export const SEGMENT_LABEL_KEYS: Record<string, string> = {
  dashboard: "nav.dashboard",
  users: "nav.users",
  projects: "nav.projects",
  "smtp-configurations": "nav.smtpConfigurations",
  "smtp-messages": "nav.smtpMessages",
  detail: "common.detailBreadcrumb",
  new: "common.newBreadcrumb",
  edit: "common.editBreadcrumb",
};
