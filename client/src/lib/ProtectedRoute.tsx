import { Navigate, Outlet } from "react-router-dom";
import { authClient } from "./auth-client";

export const ProtectedRoute = () => {
  const { data: session, isPending } = authClient.useSession();


  if (isPending) {
    return <div>Loading...</div>;
  }

 
  if (!session) {
    return <Navigate to="/signin" replace />;
  }

  
  return <Outlet />;
};