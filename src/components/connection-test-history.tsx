"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { SmtpConfigurationTest } from "@/clients/smtp-configuration-client";
import { useDateTimeFormat } from "@/hooks/use-date-time-format";

const PAGE_SIZE = 5;

interface ConnectionTestHistoryProps {
  tests: SmtpConfigurationTest[];
  loading: boolean;
  failed: boolean;
}

export function ConnectionTestHistory({ tests, loading, failed }: ConnectionTestHistoryProps) {
  const { t } = useTranslation();
  const dateTime = useDateTimeFormat("medium");
  const [page, setPage] = useState(0);

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" component="h2" gutterBottom>
        {t("smtpConfigurations.tests.title")}
      </Typography>
      {failed && <Alert severity="error">{t("smtpConfigurations.tests.loadFailed")}</Alert>}
      {!failed && !loading && tests.length === 0 && (
        <Typography color="text.secondary">{t("smtpConfigurations.tests.empty")}</Typography>
      )}
      {tests.length > 0 && (
        <>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>{t("smtpConfigurations.tests.date")}</TableCell>
                  <TableCell>{t("smtpConfigurations.tests.result")}</TableCell>
                  <TableCell>{t("smtpConfigurations.tests.error")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tests.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map((test) => (
                  <TableRow key={test.id}>
                    <TableCell>{dateTime.format(new Date(test.createdAt))}</TableCell>
                    <TableCell>
                      {t(`smtpConfigurations.tests.${test.success ? "success" : "failure"}`)}
                    </TableCell>
                    <TableCell sx={{ wordBreak: "break-word" }}>{test.error ?? "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {tests.length > PAGE_SIZE && (
            <TablePagination
              component="div"
              count={tests.length}
              page={page}
              onPageChange={(_event, next) => setPage(next)}
              rowsPerPage={PAGE_SIZE}
              rowsPerPageOptions={[PAGE_SIZE]}
              labelDisplayedRows={({ from, to, count }) => `${from}–${to} / ${count}`}
              getItemAriaLabel={(type) => t(`smtpConfigurations.tests.${type}Page`)}
            />
          )}
        </>
      )}
    </Box>
  );
}
