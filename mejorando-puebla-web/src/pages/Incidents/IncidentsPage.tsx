import { Box } from "@mui/material";
import { useState } from "react";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import IncidentFilters from "../../components/incidents/IncidentFilters";
import IncidentTable from "../../components/incidents/table/IncidentTable";

function IncidentsPage() {

  const [search, setSearch] = useState("");

  const [municipality, setMunicipality] = useState("");

  const [status, setStatus] = useState("");

  const [priority, setPriority] = useState("");

  return (
    <Box>

      <DashboardHeader />

      <IncidentFilters
        search={search}
        setSearch={setSearch}
        municipality={municipality}
        setMunicipality={setMunicipality}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
      />

      <IncidentTable />

    </Box>
  );
}

export default IncidentsPage;