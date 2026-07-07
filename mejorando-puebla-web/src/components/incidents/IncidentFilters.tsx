import type { Dispatch, SetStateAction } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
} from "@mui/material";

interface IncidentFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;

  municipality: string;
  setMunicipality: Dispatch<SetStateAction<string>>;

  status: string;
  setStatus: Dispatch<SetStateAction<string>>;

  priority: string;
  setPriority: Dispatch<SetStateAction<string>>;
}

function IncidentFilters({
  search,
  setSearch,
  municipality,
  setMunicipality,
  status,
  setStatus,
  priority,
  setPriority,
}: IncidentFiltersProps) {
  const clearFilters = () => {
    setSearch("");
    setMunicipality("");
    setStatus("");
    setPriority("");
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {/* Buscar */}
      <TextField
        label="Buscar incidente"
        placeholder="Título o descripción"
        size="small"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{
          minWidth: 280,
        }}
      />

      {/* Municipio */}
      <TextField
        select
        label="Municipio"
        size="small"
        value={municipality}
        onChange={(event) => setMunicipality(event.target.value)}
        sx={{
          minWidth: 180,
        }}
      >
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="Puebla">Puebla</MenuItem>
        <MenuItem value="Atlixco">Atlixco</MenuItem>
        <MenuItem value="Cholula">Cholula</MenuItem>
      </TextField>

      {/* Estado */}
      <TextField
        select
        label="Estado"
        size="small"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        sx={{
          minWidth: 170,
        }}
      >
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="Pendiente">Pendiente</MenuItem>
        <MenuItem value="Asignado">Asignado</MenuItem>
        <MenuItem value="Atendido">Atendido</MenuItem>
      </TextField>

      {/* Prioridad */}
      <TextField
        select
        label="Prioridad"
        size="small"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        sx={{
          minWidth: 170,
        }}
      >
        <MenuItem value="">Todas</MenuItem>
        <MenuItem value="Alta">Alta</MenuItem>
        <MenuItem value="Media">Media</MenuItem>
        <MenuItem value="Baja">Baja</MenuItem>
      </TextField>

      {/* Botón limpiar */}
      <Button
        variant="outlined"
        color="secondary"
        onClick={clearFilters}
      >
        Limpiar filtros
      </Button>
    </Box>
  );
}

export default IncidentFilters;