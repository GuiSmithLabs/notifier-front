import { buildBreadcrumbs } from "./breadcrumbs";

describe("buildBreadcrumbs", () => {
  it("shows only the dashboard on the home page", () => {
    expect(buildBreadcrumbs("/dashboard/")).toEqual([
      { labelKey: "nav.dashboard", href: "/dashboard/" },
    ]);
  });

  it("prefixes Home and keeps untranslated segments as-is", () => {
    expect(buildBreadcrumbs("/projects/detail/")).toEqual([
      { labelKey: "nav.home", href: "/dashboard/" },
      { label: "projects", href: "/projects/" },
      { label: "detail", href: "/projects/detail/" },
    ]);
  });
});
