import { Box, Typography } from "@mui/material";

function DashboardHeader() {
  const today = new Date().toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Box
      sx={{
        mb: 4,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
          }}
        >
          Dashboard
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
          }}
        >
          Bienvenido al sistema Mejorando Puebla
        </Typography>
      </Box>

      <Typography
        sx={{
          color: "text.secondary",
        }}
      >
        {today}
      </Typography>
    </Box>
  );
}

export default DashboardHeader;