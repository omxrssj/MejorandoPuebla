import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";

function Sidebar() {
  return (
    <Box
      sx={{
        width: 260,
        backgroundColor: "primary.main",
        color: "white",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          p: 3,
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        GOMA
      </Typography>

      <List>

        <ListItemButton>

          <ListItemIcon sx={{ color: "white" }}>
            <DashboardIcon />
          </ListItemIcon>

          <ListItemText primary="Dashboard" />

        </ListItemButton>

        <ListItemButton>

          <ListItemIcon sx={{ color: "white" }}>
            <AssignmentIcon />
          </ListItemIcon>

          <ListItemText primary="Incidentes" />

        </ListItemButton>

        <ListItemButton>

          <ListItemIcon sx={{ color: "white" }}>
            <BarChartIcon />
          </ListItemIcon>

          <ListItemText primary="Estadísticas" />

        </ListItemButton>

        <ListItemButton>

          <ListItemIcon sx={{ color: "white" }}>
            <SettingsIcon />
          </ListItemIcon>

          <ListItemText primary="Configuración" />

        </ListItemButton>

      </List>
    </Box>
  );
}

export default Sidebar;