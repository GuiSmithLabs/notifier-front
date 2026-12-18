"use client";

import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useSession } from "@/hooks/use-session";

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useSession();

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        {t("dashboard.title")}
      </Typography>
      <Typography>{t("dashboard.welcome", { name: user?.name })}</Typography>
      <Typography color="text.secondary">{t("dashboard.empty")}</Typography>
    </>
  );
}
