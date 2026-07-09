// src/components/dashboard/TopDrivers.tsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { topDrivers } from "../../data/Dashboarddata";

export default function TopDrivers() {
  return (
    <div className="bg-white rounded-4 p-4 h-100 d-flex flex-column">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h2 className="fs-6 fw-bold text-dark mb-0">Top Drivers</h2>
        <FontAwesomeIcon
          icon={faChevronRight}
          className="text-secondary"
          style={{ fontSize: "12px", cursor: "pointer" }}
        />
      </div>

      <div className="d-flex flex-column gap-3 overflow-auto">
        {topDrivers.map((driver) => (
          <div
            key={driver.id}
            className="d-flex align-items-center justify-content-between gap-2 px-2 py-2 rounded-3"
            style={{
              cursor: "pointer",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#f8f9fa";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <div
              className="d-flex align-items-center gap-2"
              style={{ minWidth: 0 }}
            >
              <span
                className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 text-white fw-semibold"
                style={{
                  width: "38px",
                  height: "38px",
                  background: driver.avatarColor,
                  fontSize: "12px",
                }}
              >
                {driver.initials}
              </span>
              <div className="text-truncate">
                <div
                  className="fw-semibold text-dark text-truncate"
                  style={{ fontSize: "13px" }}
                >
                  {driver.name}
                </div>
                <div
                  className="text-secondary text-truncate"
                  style={{ fontSize: "11px" }}
                >
                  {driver.phone}
                </div>
              </div>
            </div>
            <div className="text-end flex-shrink-0">
              <div className="text-secondary" style={{ fontSize: "11px" }}>
                Orders: {driver.orders}
              </div>
              <div
                className="fw-semibold text-dark"
                style={{ fontSize: "12.5px" }}
              >
                Income: {driver.income}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}