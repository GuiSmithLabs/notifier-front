import { buildBreadcrumbs } from "./breadcrumbs";

describe("buildBreadcrumbs", () => {
  it("shows only the dashboard on the home page", () => {
    expect(buildBreadcrumbs("/dashboard/")).toEqual([
      { labelKey: "nav.dashboard", href: "/dashboard/" },
    ]);
  });

  it("prefixes Home and keeps untranslated segments as-is", () => {
    expect(buildBreadcrumbs("/unknown/other/")).toEqual([
      { labelKey: "nav.home", href: "/dashboard/" },
      { label: "unknown", href: "/unknown/" },
      { label: "other", href: "/unknown/other/" },
    ]);
  });

  it("translates the detail segment of SMTP messages", () => {
    expect(buildBreadcrumbs("/smtp-messages/detail/")).toEqual([
      { labelKey: "nav.home", href: "/dashboard/" },
      { labelKey: "nav.smtpMessages", href: "/smtp-messages/" },
      { labelKey: "common.detailBreadcrumb", href: "/smtp-messages/detail/" },
    ]);
  });
});
