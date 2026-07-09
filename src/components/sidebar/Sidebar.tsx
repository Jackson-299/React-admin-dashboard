// src/components/sidebar/Sidebar.tsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGaugeHigh,
  faClipboardList,
  faCarSide,
  faUsers,
  faIdCardClip,
  faClock,
  faMapLocationDot,
  faCarBurst,
  faCodeBranch,
  faUserShield,
  faGear,
  faCircleUser,
  faAnglesLeft,
  faAnglesRight,
} from "@fortawesome/free-solid-svg-icons";

interface NavItem {
  key: string;
  label: string;
  icon: typeof faGaugeHigh;
  /** Only Dashboard is wired to a real route for now — the rest are
   * visual placeholders until those pages get built. */
  path?: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: faGaugeHigh, path: "/dashboard" },
  { key: "orders", label: "Orders", icon: faClipboardList },
  { key: "rides", label: "Rides", icon: faCarSide },
  { key: "clients", label: "Clients", icon: faUsers },
  { key: "drivers", label: "Drivers", icon: faIdCardClip },
  { key: "shift", label: "Shift", icon: faClock },
  { key: "livemap", label: "Live map", icon: faMapLocationDot },
  { key: "carclasses", label: "Car classes", icon: faCarBurst },
  { key: "branches", label: "Branches", icon: faCodeBranch },
  { key: "moderators", label: "Moderators", icon: faUserShield },
  { key: "settings", label: "Settings", icon: faGear },
];

const COLLAPSED_WIDTH = 80;
const EXPANDED_WIDTH = 248;

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  userName?: string;
  userPhone?: string;
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  userName = "Maharram",
  userPhone = "+998 (90) 456-45-10",
}: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const width = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  return (
    <div
      className="d-flex flex-column text-white flex-shrink-0"
      style={{
        width,
        minHeight: "100vh",
        background: "#14181f",
        transition: "width 0.2s ease",
        overflowX: "hidden",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Profile block */}
      <div
        className={`d-flex align-items-center gap-2 px-3 py-4 border-bottom border-secondary border-opacity-25 ${
          collapsed ? "justify-content-center" : ""
        }`}
      >
        <FontAwesomeIcon icon={faCircleUser} style={{ fontSize: "34px", color: "#8a94a6", cursor: "pointer" }} />
        {!collapsed && (
          <div className="text-truncate">
            <div className="fw-semibold text-truncate" style={{ fontSize: "14px" }}>
              {userName}
            </div>
            <div className="text-secondary text-truncate" style={{ fontSize: "11.5px" }}>
              {userPhone}
            </div>
          </div>
        )}
      </div>

      {/* Collapse / expand toggle */}
      <div className={`d-flex px-3 pt-3 pb-1 ${collapsed ? "justify-content-center" : "justify-content-end"}`}>
        <button
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="btn btn-sm p-1 border-0 text-secondary"
          style={{ background: "transparent", lineHeight: 1 }}
        >
          <FontAwesomeIcon icon={collapsed ? faAnglesRight : faAnglesLeft} />
        </button>
      </div>

      {!collapsed && (
        <div
          className="text-secondary text-uppercase px-3 pb-2"
          style={{ fontSize: "10.5px", letterSpacing: "0.08em" }}
        >
          Main menu
        </div>
      )}

      {/* Nav items */}
      <div className="d-flex flex-column gap-1 px-2 flex-grow-1">
        {NAV_ITEMS.map((item) => {
          const isActive = item.path ? location.pathname === item.path : false;
          const isHovered = hoveredKey === item.key;

          const rowBg = isActive ? "#ffffff" : isHovered ? "rgba(255,255,255,0.06)" : "transparent";
          const textColor = isActive ? "#12172a" : "#c3c9d4";
          const iconBadgeBg = isActive ? "#2f6fed" : "transparent";
          const iconColor = isActive ? "#ffffff" : "#c3c9d4";

          return (
            <div
              key={item.key}
              role="button"
              onMouseEnter={() => setHoveredKey(item.key)}
              onMouseLeave={() => setHoveredKey(null)}
              onClick={() => item.path && navigate(item.path)}
              className={`d-flex align-items-center gap-2 rounded-3 px-2 py-2 ${
                collapsed ? "justify-content-center" : ""
              }`}
              style={{
                background: rowBg,
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: isActive ? 600 : 500,
                transition: "background 0.15s ease, color 0.15s ease",
              }}
              title={collapsed ? item.label : undefined}
            >
              <span
                className="d-flex align-items-center justify-content-center rounded-2 flex-shrink-0"
                style={{
                  width: "28px",
                  height: "28px",
                  background: iconBadgeBg,
                  color: iconColor,
                  transition: "background 0.15s ease, color 0.15s ease",
                }}
              >
                <FontAwesomeIcon icon={item.icon} style={{ fontSize: "13px" }} />
              </span>
              {!collapsed && (
                <span className="text-truncate" style={{ color: textColor }}>
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}