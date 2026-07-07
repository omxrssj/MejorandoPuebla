import {
  AppBar,
  Avatar,
  Badge,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Header() {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={1}
      sx={{
        backgroundColor: "background.paper",
      }}
    >
      <Toolbar>

        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            color: "text.primary",
            fontWeight: 700,
          }}
        >
          Mejorando Puebla
        </Typography>

        <IconButton>

          <Badge badgeContent={3} color="error">

            <NotificationsIcon />

          </Badge>

        </IconButton>

        <Avatar
          sx={{
            ml: 3,
            bgcolor: "primary.main",
          }}
        >
          O
        </Avatar>

      </Toolbar>
    </AppBar>
  );
}

export default Header;