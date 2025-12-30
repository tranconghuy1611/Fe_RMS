export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-indigo-600 mb-3">
            RMSJobs
          </h3>
          <p className="text-gray-600 text-base leading-relaxed">
            Nền tảng tuyển dụng và quản lý hồ sơ ứng viên
            dành cho doanh nghiệp hiện đại.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Sản phẩm</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Việc làm</li>
            <li>Tạo CV</li>
            <li>Nhà tuyển dụng</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Hỗ trợ</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Hướng dẫn</li>
            <li>Câu hỏi thường gặp</li>
            <li>Liên hệ</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Pháp lý</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Điều khoản</li>
            <li>Bảo mật</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} RMSJobs. All rights reserved.
      </div>
    </footer>
  );
}
