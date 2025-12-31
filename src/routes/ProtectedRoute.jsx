import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/auth.store"; // điều chỉnh path cho đúng
import { Loader2 } from "lucide-react";

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuthStore();

  const location = useLocation();

  // Đang kiểm tra auth (thường khi refresh trang)
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto" />
          <p className="text-gray-600">Đang xác thực...</p>
        </div>
      </div>
    );
  }

  // Chưa đăng nhập → đẩy về login, giữ nguyên URL để quay lại sau khi login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Đã đăng nhập → render nội dung bên trong
  return <Outlet />;
}