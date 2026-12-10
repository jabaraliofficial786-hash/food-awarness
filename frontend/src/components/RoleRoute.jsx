import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

// Wrap a route that requires one of the given roles, e.g. <RoleRoute roles={["admin"]}>
const RoleRoute = ({ roles, children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <LoadingSpinner label="Checking your session..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (!roles.includes(user.role)) {
    return (
      <div className="max-w-xl mx-auto text-center py-24 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">403 Unauthorized</h1>
        <p className="text-gray-500">You don't have permission to view this page.</p>
      </div>
    );
  }
  return children;
};

export default RoleRoute;
