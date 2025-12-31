import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { login } from "../services/auth.service";
import { useAuthStore } from "../store/auth.store";
import Header from "../components/layout/Header";
import { toast } from "sonner";
export default function Login() {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ FIX
  const setAuth = useAuthStore((state) => state.setAuth);

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu");
      return;
    }

    try {
      setLoading(true);

      // login() đã return res.data
      const res = await login({
        username: email.trim(),
        password,
      });

      const apiData = res?.data; // ✅ FIX

      if (!apiData?.accessToken) {
        throw new Error("API không trả về accessToken");
      }

      const authPayload = {
        accessToken: apiData.accessToken,
        refreshToken: apiData.refreshToken || null,
        user: {
          email: apiData.email || email,
          fullName: apiData.fullName || "User",
          role: apiData.role || "USER",
        },
      };

      setAuth(authPayload);

      // ──── DEBUG ────
      console.log("==== LOGIN SUCCESS ====");
      console.log(authPayload);
      console.log("======================");

      toast.success("Đăng nhập thành công!", {
        description: `Chào ${authPayload.user.fullName} (${authPayload.user.role})`,
        duration: 4000,
      });

      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });

    } catch (err) {
      console.error("Login failed:", err);

      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Đăng nhập thất bại, vui lòng thử lại";

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Header />
      <div
        className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-indigo-200 via-purple-200 to-blue-200 p-6"
      >
        <div
          className="w-full max-w-6xl min-h-[700px]
        bg-white rounded-3xl
        shadow-[0_30px_80px_rgba(0,0,0,0.25)]
        overflow-hidden flex flex-col lg:flex-row"
        >
          {/* LEFT */}
          <div className="w-full lg:w-1/2 p-10 lg:p-14 xl:p-16 flex flex-col justify-center bg-white">
            <div className="max-w-md mx-auto w-full space-y-8">
              {/* Title */}
              <div className="text-center lg:text-left">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
                  Chào mừng trở lại!
                </h1>
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  Vui lòng nhập thông tin để tiếp tục nộp hồ sơ.
                </p>
              </div>

              {/* Form */}
              <form
                className="space-y-6"
                onSubmit={handleLogin}
              >
                {/* Email */}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email hoặc tên đăng nhập"
                    className="w-full pl-12 pr-4 py-4
                    bg-gray-50/80 border border-gray-200 rounded-2xl
                    text-lg text-gray-900 placeholder-gray-500
                    focus:bg-white focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100/60
                    transition-all outline-none"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mật khẩu"
                    className="w-full pl-12 pr-12 py-4
                    bg-gray-50/80 border border-gray-200 rounded-2xl
                    text-lg text-gray-900 placeholder-gray-500
                    focus:bg-white focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100/60
                    transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2
                    text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>

                {/* Options */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-base">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="h-5 w-5 rounded border-gray-300 text-indigo-600"
                    />
                    <span className="text-gray-700 font-medium">
                      Ghi nhớ đăng nhập
                    </span>
                  </label>

                  <a
                    href="#"
                    className="text-indigo-600 font-medium hover:text-indigo-800"
                  >
                    Quên mật khẩu?
                  </a>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6
                  bg-gradient-to-r from-indigo-600 to-indigo-700
                  text-white font-semibold text-xl rounded-2xl
                  hover:from-indigo-700 hover:to-indigo-800
                  focus:ring-4 focus:ring-indigo-200/50
                  transition-all shadow-lg hover:shadow-xl
                  flex items-center justify-center gap-2 group"
                >
                  Đăng nhập
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </form>

              {/* Divider */}
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-base">
                  <span className="px-4 bg-white text-gray-500 font-medium">
                    hoặc tiếp tục với
                  </span>
                </div>
              </div>

              {/* Social */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  className="flex items-center justify-center gap-3 py-4 px-6
                border border-gray-200 rounded-2xl
                hover:bg-gray-50 text-lg font-medium text-gray-700"
                >
                  Google
                </button>

                <button
                  className="flex items-center justify-center gap-3 py-4 px-6
                border border-gray-200 rounded-2xl
                hover:bg-gray-50 text-lg font-medium text-gray-700"
                >
                  LinkedIn
                </button>
              </div>

              {/* Register */}
              <p className="text-center text-lg text-gray-600 mt-8">
                Bạn chưa có tài khoản?{" "}
                <a
                  href="#"
                  className="text-indigo-600 font-semibold hover:text-indigo-800"
                >
                  Đăng ký ngay
                </a>
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-indigo-600 to-blue-700 p-16 text-white relative">
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="text-8xl font-light opacity-20 mb-10">,,</div>

              <blockquote className="text-2xl lg:text-3xl leading-relaxed font-light mb-10">
                "Tìm kiếm công việc mơ ước chưa bao giờ dễ dàng đến thế.
                Nền tảng này đã giúp tôi kết nối với những nhà tuyển dụng hàng đầu."
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
                  N
                </div>
                <div>
                  <p className="font-semibold text-lg">
                    Trần Công Huy
                  </p>
                  <p className="text-indigo-100">
                    Product Manager tại TechCorp
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full bg-[radial-gradient(circle_at_30%_20%,white_0%,transparent_60%)]" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
