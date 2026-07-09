// src/layouts/DashboardLayout.tsx
import type { ReactNode } from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

interface DashboardLayoutProps {
  statusCards: ReactNode;
  statisticsChart: ReactNode;
  topDrivers: ReactNode;
  ordersTable: ReactNode;
}

/**
 * Arranges the four dashboard sections to match the reference layout:
 * left column = StatusCards on top, StatisticsChart below it;
 * right column = TopDrivers, running the same height as the left column;
 * full-width row underneath = OrdersTable.
 * The actual section components get built next — this file only owns
 * the grid/spacing so those pieces can be dropped in as-is.
 */
export default function DashboardLayout({
  statusCards,
  statisticsChart,
  topDrivers,
  ordersTable,
}: DashboardLayoutProps) {
  return (
    <div className="d-flex flex-column gap-4">
      <Row className="g-4">
        <Col lg={8} className="d-flex flex-column gap-4">
          {statusCards}
          {statisticsChart}
        </Col>
        <Col lg={4}>{topDrivers}</Col>
      </Row>

      <Row className="g-4">
        <Col xs={12}>{ordersTable}</Col>
      </Row>
    </div>
  );
}