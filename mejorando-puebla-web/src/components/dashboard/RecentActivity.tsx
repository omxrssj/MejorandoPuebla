import {
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  Typography,
} from "@mui/material";

function RecentActivity() {
  return (
    <Card sx={{ mt: 4 }}>

      <CardContent>

        <Typography
          variant="h6"
          gutterBottom
        >
          Centro de actividad reciente
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <List>

          <ListItem>
            📍 Nuevo incidente registrado
          </ListItem>

          <ListItem>
            🤖 CNN clasificó un incidente
          </ListItem>

          <ListItem>
            🏢 Dependencia cambió estado a Atendido
          </ListItem>

        </List>

      </CardContent>

    </Card>
  );
}

export default RecentActivity;