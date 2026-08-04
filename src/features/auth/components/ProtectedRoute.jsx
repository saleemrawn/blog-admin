import { useEffect } from "react";
import { Navigate, Outlet } from "react-router";
import { useAuthContext } from "../context/AuthContext";
import { Spinner } from "@radix-ui/themes";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, isLoading } = useAuthContext();

  if (isLoading) {
    return <Spinner loading={isLoading} size={"3"} />;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children ?? <Outlet />;
};

export { ProtectedRoute };
