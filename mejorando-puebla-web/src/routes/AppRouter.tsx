import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import DashboardPage from "../pages/Dashboard/DashboardPage";
import IncidentsPage from "../pages/Incidents/IncidentsPage";
import StatisticsPage from "../pages/Statistics/StatisticsPage";
import SettingsPage from "../pages/Settings/SettingsPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <DashboardPage />
            </MainLayout>
          }
        />

        <Route
          path="/incidentes"
          element={
            <MainLayout>
              <IncidentsPage />
            </MainLayout>
          }
        />

        <Route
          path="/estadisticas"
          element={
            <MainLayout>
              <StatisticsPage />
            </MainLayout>
          }
        />

        <Route
          path="/configuracion"
          element={
            <MainLayout>
              <SettingsPage />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;