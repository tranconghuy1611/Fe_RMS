import { Link, NavLink } from "react-router-dom";

const menu = [
  { name: "Trang chủ", path: "/" },
  { name: "Việc làm", path: "/jobs" },
  { name: "CV", path: "/cv" },
  { name: "Nhà tuyển dụng", path: "/employers" },
];

export default function Header() {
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
      </div>
    </header>
  );
}
