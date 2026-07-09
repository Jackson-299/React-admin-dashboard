// src/routes/ProtectedRoute.tsx
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { getSession } from "../utils/localStorageAuth";

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Wraps any route that should only be reachable after a successful
 * Signin. If there's no active session (e.g. someone types /dashboard
 * directly into the URL bar without logging in), they're bounced to
 * the Signin page instead.
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}