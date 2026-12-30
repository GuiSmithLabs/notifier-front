import Box from "@mui/material/Box";

interface HtmlPreviewProps {
  html: string;
  title: string;
}

export function HtmlPreview({ html, title }: HtmlPreviewProps) {
  return (
    // Sandbox without permissions: the e-mail HTML cannot run scripts or reach the dashboard
    <Box
      component="iframe"
      title={title}
      sandbox=""
      srcDoc={html}
      sx={{
        width: "100%",
        minHeight: 320,
        border: 1,
        borderColor: "divider",
        borderRadius: 1,
        bgcolor: "#fff",
      }}
    />
  );
}
