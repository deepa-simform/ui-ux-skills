import { getHealthcareAnalyticsData } from "@/components/dashboard/data";
import { HealthcareDashboard } from "@/components/dashboard/healthcare-dashboard";

export default async function Home() {
  const dashboardData = await getHealthcareAnalyticsData();

  return <HealthcareDashboard data={dashboardData} />;
}
