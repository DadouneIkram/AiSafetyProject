import { Navigate, Outlet } from "react-router";
import Sidebar from "../home/sidebar";
import { selectIsAuthenticated } from "../../features/auth/authSlice";
import { useAppSelector } from "../../hooks/store";

const HomeLayout = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/auth/sign-in" />;
  }
  return (
    <main className="w-full min-h-svh grid grid-cols-[auto_1fr]">
      <Sidebar />
      <Outlet />
    </main>
  );
};

export default HomeLayout;
