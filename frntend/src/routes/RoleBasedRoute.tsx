import React from "react";
import { Navigate } from "react-router-dom";
import type { UserRole } from "../store/authStore";

interface RoleBasedRouteProps {
  userRole?: UserRole;
  admin?: React.ReactNode;
  advisor?: React.ReactNode;
  user?: React.ReactNode;
  fallback?: React.ReactNode;
}

const RoleBasedRoute: React.FC<RoleBasedRouteProps> = ({
  userRole,
  admin,
  advisor,
  user,
  fallback,
}) => {
  switch (userRole) {
    case "admin":
      return admin ? <>{admin}</> : <Navigate to="/dashboard" replace />;
    case "advisor":
      return advisor ? <>{advisor}</> : <Navigate to="/dashboard" replace />;
    case "user":
      return user ? <>{user}</> : <Navigate to="/dashboard" replace />;
    default:
      return fallback ? <>{fallback}</> : <Navigate to="/dashboard" replace />;
  }
};

export default RoleBasedRoute;
