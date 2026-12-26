"use client";

import { Suspense } from "react";
import NextLink from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AddIcon from "@mui/icons-material/Add";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useProjects } from "@/hooks/use-projects";
import { useSmtpMessages } from "@/hooks/use-smtp-messages";
import { ROUTES } from "@/lib/routes";
import { ProjectSelect } from "./project-select";
import { SmtpMessagesGrid } from "./smtp-messages-grid";

// A API só lista mensagens de um projeto por vez; o projeto escolhido fica na URL (?projectId=)
function SmtpMessagesContent() {
  const { t } = useTranslation();
  const router = useRouter();
  const projectId = useSearchParams().get("projectId");
  const { projects, loading: loadingProjects } = useProjects();
  const { messages, loading, failed, refreshing, reload } = useSmtpMessages(projectId);

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
          mb: 1,
        }}
      >
        <Typography variant="h4" component="h1">
          {t("smtpMessages.title")}
        </Typography>
        <Button
          component={NextLink}
          href={ROUTES.newSmtpMessage(projectId ?? undefined)}
          variant="contained"
          startIcon={<AddIcon />}
        >
          {t("smtpMessages.new")}
        </Button>
      </Box>
      <Box sx={{ maxWidth: 360, mb: 2 }}>
        <ProjectSelect
          projects={projects}
          value={projectId ?? ""}
          onChange={(id) => router.replace(ROUTES.smtpMessages(id))}
          loading={loadingProjects}
        />
      </Box>
      {projectId ? (
        <SmtpMessagesGrid
          messages={messages}
          loading={loading}
          failed={failed}
          refreshing={refreshing}
          onRefresh={reload}
        />
      ) : (
        <Alert severity="info">{t("smtpMessages.chooseProject")}</Alert>
      )}
    </>
  );
}

export function SmtpMessagesView() {
  return (
    <Suspense>
      <SmtpMessagesContent />
    </Suspense>
  );
}
