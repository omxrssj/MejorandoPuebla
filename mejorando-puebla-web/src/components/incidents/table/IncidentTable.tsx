import { incidents } from "../../../data/incidents";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

function IncidentTable() {
  return (
    <TableContainer
      component={Paper}
      elevation={2}
      sx={{
        borderRadius: 3,
      }}
    >
      <Table>

        <TableHead>
            <TableRow
                sx={{
                backgroundColor: "grey.100",
                }}
            >
                <TableCell sx={{ fontWeight: 700 }}>Prioridad</TableCell>

                <TableCell sx={{ fontWeight: 700 }}>Categoría</TableCell>

                <TableCell sx={{ fontWeight: 700 }}>Estado</TableCell>

                <TableCell sx={{ fontWeight: 700 }}>Municipio</TableCell>

                <TableCell sx={{ fontWeight: 700 }}>Reportes</TableCell>

                <TableCell sx={{ fontWeight: 700 }}>Fecha</TableCell>

                <TableCell
                align="center"
                sx={{ fontWeight: 700 }}
                >
                Acciones
                </TableCell>
            </TableRow>
        </TableHead>

        <TableBody>
            {incidents.map((incident) => (
                <TableRow
                key={incident.id}
                hover
                sx={{
                    cursor: "pointer",
                }}
                >
                <TableCell>{incident.priority}</TableCell>
                <TableCell>{incident.category}</TableCell>
                <TableCell>{incident.status}</TableCell>
                <TableCell>{incident.municipality}</TableCell>
                <TableCell>{incident.reports}</TableCell>
                <TableCell>{incident.createdAt}</TableCell>
                <TableCell align="center">
                    Ver
                </TableCell>
                </TableRow>
            ))}
        </TableBody>

      </Table>

    </TableContainer>
  );
}

export default IncidentTable;