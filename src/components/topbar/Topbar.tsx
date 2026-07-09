// src/components/topbar/Topbar.tsx
import { useState } from "react";
import Button from "react-bootstrap/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";

interface TopbarProps {
  userName?: string;
  onLogout: () => void;
}

/**
 * Simple topbar, per spec: a welcome message on the left and a Logout
 * button on the right. No extra widgets — sidebar carries the rest of
 * the chrome (profile, nav, collapse toggle).
 */
export default function Topbar({ userName = "Maharram", onLogout }: TopbarProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="d-flex align-items-center justify-content-between px-4 py-3 bg-white border-bottom"
      style={{ borderColor: "#e6e8ec" }}
    >
      <div>
        <h1 className="fs-5 fw-bold text-dark mb-0">Good morning, {userName} 👋</h1>
        <p className="text-secondary small mb-0">You have 1 new message</p>
      </div>

      <Button
        variant={hovered ? "dark" : "outline-dark"}
        size="sm"
        className="d-flex align-items-center gap-2 rounded-3 px-3"
        onClick={onLogout}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <FontAwesomeIcon icon={faRightFromBracket} />
        <span>Logout</span>
      </Button>
    </div>
  );
}