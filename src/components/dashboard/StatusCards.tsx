// src/components/dashboard/StatusCards.tsx
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList, faSackDollar, faChartLine, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { summaryCards } from "../../data/Dashboarddata";

// Map each card id to an icon — kept separate from the data file so the
// data stays plain/serializable (safe to later swap for real API JSON).
const ICONS: Record<string, typeof faClipboardList> = {
  orders: faClipboardList,
  earnings: faSackDollar,
  profit: faChartLine,
};

export default function StatusCards() {
  return (
    <div>
      <h2 className="fs-6 fw-bold text-dark mb-3">Knowledge base</h2>
      <Row className="g-3">
        {summaryCards.map((card) => (
          <Col key={card.id} xs={12} sm={4}>
            <div
  className="d-flex align-items-center justify-content-between rounded-4 px-3 py-3"
  style={{
    background: card.bgColor,
    cursor: "pointer",
    transition: "all 0.25s ease",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-2px)";
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
              <div className="d-flex align-items-center gap-2" style={{ minWidth: 0 }}>
                <span
                  className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0 text-white"
                  style={{ width: "36px", height: "36px", background: card.iconBg }}
                >
                  <FontAwesomeIcon icon={ICONS[card.id]} style={{ fontSize: "14px" }} />
                </span>
                <div className="text-truncate">
                  <div className="fw-semibold text-dark text-truncate" style={{ fontSize: "13px" }}>
                    {card.label}
                  </div>
                  <div className="text-secondary text-truncate" style={{ fontSize: "12px" }}>
                    {card.value}
                  </div>
                </div>
              </div>
              <FontAwesomeIcon icon={faChevronRight} className="text-secondary flex-shrink-0" style={{ fontSize: "12px" }} />
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}