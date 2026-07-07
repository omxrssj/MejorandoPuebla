import DashboardHeader from "../../components/dashboard/DashboardHeader";
import KPISection from "../../components/dashboard/KPISection";
import RecentActivity from "../../components/dashboard/RecentActivity";

function DashboardPage() {
  return (
    <>
      <DashboardHeader />

      <KPISection />

      <RecentActivity />
    </>
  );
}

export default DashboardPage;