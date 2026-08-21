import { Navigate, useLocation } from "react-router-dom";

const AUTH_KEY = "scf-manager-auth";

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const isAuthenticated = sessionStorage.getItem(AUTH_KEY) === "true";

  if (!isAuthenticated) {
    return <Navigate to="/manager/login" replace state={{ from: location }} />;
  }

  return children;
}