// components/ProtectedRoute.jsx
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import API from "../utils/axios";

export default function ProtectedRoute({ allowedRoles }) {
  const [auth, setAuth] = useState({ loading: true, isAuthenticated: false, role: null });
console.log(auth)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await API.get("/auth/profile", { withCredentials: true });
        setAuth({ loading: false, isAuthenticated: true, role: res.data.role });
      } catch (err) {
        setAuth({ loading: false, isAuthenticated: false, role: null });
      }
    };

    checkAuth();
  }, []);

  if (auth.loading) return <div>Loading...</div>;

  if (!auth.isAuthenticated) return <Navigate to="/login" />;

  if (allowedRoles && !allowedRoles.includes(auth.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return <Outlet />;
}
