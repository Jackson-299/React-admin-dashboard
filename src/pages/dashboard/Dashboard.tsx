// src/pages/dashboard/Dashboard.tsx
import MainLayout from "../../layouts/MainLayout";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatusCards from "../../components/dashboard/StatusCards";
import StatisticsChart from "../../components/dashboard/StatisticsChart";
import TopDrivers from "../../components/dashboard/TopDrivers";
import OrdersTable from "../../components/dashboard/OrdersTable";

export default function Dashboard() {
  return (
    <MainLayout>
      <DashboardLayout
        statusCards={<StatusCards />}
        statisticsChart={<StatisticsChart />}
        topDrivers={<TopDrivers />}
        ordersTable={<OrdersTable />}
      />
    </MainLayout>
  );
}