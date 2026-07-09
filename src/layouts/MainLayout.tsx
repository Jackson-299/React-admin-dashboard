// src/layouts/MainLayout.tsx
import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";
import Topbar from "../components/topbar/Topbar";
import { getSession, clearSession } from "../utils/localStorageAuth";

interface MainLayoutProps {
  children: ReactNode;
}

/**
 * Shell used by every authenticated page: Sidebar on the left, Topbar +
 * page content on the right. Owns the sidebar collapsed/expanded state
 * and the logout action, so pages just drop their content in as children.
 */
export default function MainLayout({ children }: MainLayoutProps) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const session = getSession();

  // Show just the part before "@" as a friendly display name.
  const displayName = session?.email
  ? session.email.split("@")[0].replace(/[^a-zA-Z]/g, "")
  : "Maharram";

  const handleLogout = () => {
    clearSession();
    navigate("/login", { replace: true });
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", background: "#f4f5f7" }}>
      <Sidebar userName={displayName} collapsed={collapsed} onToggleCollapse={() => setCollapsed((v) => !v)} />

      <div className="d-flex flex-column flex-grow-1" style={{ minWidth: 0 }}>
        <Topbar userName={displayName} onLogout={handleLogout} />
        <div className="flex-grow-1 p-4">{children}</div>
      </div>
    </div>
  );
}