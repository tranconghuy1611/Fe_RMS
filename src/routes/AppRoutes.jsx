import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home/Home";
import MainLayout from "../components/layout/MainLayout";
import { Toaster } from 'sonner'
import ProtectedRoute from "../routes/ProtectedRoute"; // import cái mới
export default function AppRoutes() {
  return (
    <>
    <Toaster richColors position="top-right" closeButton duration={4000} />
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Layout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
    </>
  );
}
