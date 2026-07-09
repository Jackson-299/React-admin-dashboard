// src/components/dashboard/OrdersTable.tsx
import { useState } from "react";
import Table from "react-bootstrap/Table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { orders } from "../../data/Dashboarddata";
import type { OrderRecord } from "../../data/Dashboarddata";

const COMFORT_STYLES: Record<OrderRecord["carComfort"], { bg: string; text: string; label: string }> = {
  simple: { bg: "#e8edff", text: "#3b6cf0", label: "Simple" },
  ultra: { bg: "#ffe3ea", text: "#f0466f", label: "Ultra" },
  convenient: { bg: "#e3f7ec", text: "#2bbf8a", label: "Convenient" },
};

const PAGE_SIZE = 5;

export default function OrdersTable() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));
  const pageRows = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-white rounded-4 p-4">
      <div className="table-responsive">
        <Table hover className="align-middle mb-0" style={{ fontSize: "13px" }}>
          <thead>
            <tr className="text-secondary" style={{ fontSize: "11.5px" }}>
              <th style={{ width: "36px" }}>
                <input type="checkbox" className="form-check-input" disabled />
              </th>
              <th>User</th>
              <th>Car Comfort</th>
              <th>Ordered Time</th>
              <th>Start Location</th>
              <th>Destination</th>
              <th className="text-end">Income</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((order) => {
              const comfort = COMFORT_STYLES[order.carComfort];
              const isChecked = selected.has(order.id);

              return (
                <tr key={order.id} style={{cursor: "pointer"}}>
                  <td>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={isChecked}
                      onChange={() => toggleRow(order.id)}
                      style={{cursor: "pointer"}}
                    />
                  </td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-flex align-items-center justify-content-center rounded-circle text-white fw-semibold flex-shrink-0"
                        style={{ width: "32px", height: "32px", background: order.avatarColor, fontSize: "11px" }}
                      >
                        {order.initials}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="fw-semibold text-dark text-truncate">{order.user}</div>
                        <div className="text-secondary text-truncate" style={{ fontSize: "11px" }}>
                          {order.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className="rounded-pill px-2 py-1 fw-semibold"
                      style={{ background: comfort.bg, color: comfort.text, fontSize: "11.5px" }}
                    >
                      {comfort.label}
                    </span>
                  </td>
                  <td className="text-secondary">{order.orderedTime}</td>
                  <td className="text-secondary" style={{ maxWidth: "220px" }}>
                    <div className="text-truncate">{order.startLocation}</div>
                  </td>
                  <td className="text-secondary" style={{ maxWidth: "180px" }}>
                    <div className="text-truncate">{order.destination}</div>
                  </td>
                  <td className="text-end fw-semibold" style={{ color: "#2bbf8a" }}>
                    {order.income}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>

      {/* Pagination footer */}
      <div className="d-flex align-items-center justify-content-between mt-3">
        <span className="text-secondary" style={{ fontSize: "12px" }}>
          {(page - 1) * PAGE_SIZE + 1}-{Math.min(page * PAGE_SIZE, orders.length)} of {orders.length} items
        </span>

        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-sm btn-light border-0 d-flex align-items-center justify-content-center"
            style={{ width: "28px", height: "28px" }}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <FontAwesomeIcon icon={faChevronLeft} style={{ fontSize: "11px" }} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className="btn btn-sm border-0 fw-semibold"
              style={{
                width: "28px",
                height: "28px",
                background: p === page ? "#3b6cf0" : "transparent",
                color: p === page ? "#ffffff" : "#12172a",
              }}
            >
              {p}
            </button>
          ))}

          <button
            className="btn btn-sm btn-light border-0 d-flex align-items-center justify-content-center"
            style={{ width: "28px", height: "28px" }}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            <FontAwesomeIcon icon={faChevronRight} style={{ fontSize: "11px" }} />
          </button>
        </div>
      </div>
    </div>
  );
}