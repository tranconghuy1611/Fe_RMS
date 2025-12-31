import { Link, NavLink } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import { useAuthStore } from "../../store/auth.store";

const menu = [
  { name: "Trang chủ", path: "/" },
  { name: "Việc làm", path: "/jobs" },
  { name: "CV", path: "/cv" },
  { name: "Nhà tuyển dụng", path: "/employers" },
];

export default function Header() {
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          RMS<span className="text-gray-900">Jobs</span>
        </Link>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-base font-medium transition ${
                  isActive
                    ? "text-indigo-600"
                    : "text-gray-600 hover:text-indigo-600"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        {!user ? (
          /* ========= CHƯA ĐĂNG NHẬP ========= */
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-base font-medium text-gray-700 hover:text-indigo-600"
            >
              Đăng nhập
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-base font-medium hover:bg-indigo-700 transition"
            >
              Đăng ký
            </Link>
          </div>
        ) : (
          /* ========= ĐÃ ĐĂNG NHẬP ========= */
          <div className="relative group">
            <button className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                {user.fullName?.charAt(0).toUpperCase()}
              </div>

              <span className="hidden sm:block font-medium text-gray-700">
                {user.fullName}
              </span>
            </button>

            {/* Dropdown */}
            <div
              className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg
              opacity-0 invisible group-hover:opacity-100 group-hover:visible
              transition-all"
            >
              <Link
                to="/profile"
                className="flex items-center gap-2 px-4 py-3 hover:bg-gray-100 text-gray-700"
              >
                <User size={18} />
                Hồ sơ cá nhân
              </Link>

              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-3
                hover:bg-gray-100 text-red-600"
              >
                <LogOut size={18} />
                Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
