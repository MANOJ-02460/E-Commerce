import { Navigate, Outlet, useLocation } from "react-router-dom";

const UserRoute = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default UserRoute;
