import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#7B1E3A",
    },
    secondary: {
      main: "#1565C0",
    },
    success: {
      main: "#2E7D32",
    },
    warning: {
      main: "#F9A825",
    },
    background: {
      default: "#F5F7FA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#263238",
      secondary: "#607D8B",
    },
  },

  typography: {
    fontFamily: "Inter, Arial, sans-serif",
  },

  shape: {
    borderRadius: 12,
  },
});