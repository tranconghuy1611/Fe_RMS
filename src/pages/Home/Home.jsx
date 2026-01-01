import { Briefcase, Search, Users, CheckCircle } from "lucide-react";
import Reveal from "../../components/common/Reveal";
import JobList from "../../components/Jobs/JobList";
export default function Home() {
    return (
        <div className="bg-gray-50">
            {/* HERO */}
            <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                <div className="max-w-7xl mx-auto px-6 py-24 text-center">
                    <Reveal>
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                            Nền tảng tuyển dụng & ứng tuyển việc làm
                            <br className="hidden md:block" />
                            <span className="text-indigo-200"> dành cho tương lai của bạn</span>
                        </h1>
                    </Reveal>

                    <p className="mt-6 text-lg text-indigo-100 max-w-2xl mx-auto">
                        Kết nối ứng viên tài năng với doanh nghiệp hàng đầu một cách
                        nhanh chóng và hiệu quả.
                    </p>

                    {/* SEARCH BOX */}
                    <div className="mt-10 bg-white rounded-2xl shadow-xl p-4 flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
                        <div className="flex items-center gap-3 flex-1">
                            <Search className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Vị trí tuyển dụng, kỹ năng..."
                                className="w-full outline-none text-gray-700"
                            />
                        </div>

                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold">
                            Tìm việc
                        </button>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { icon: <Briefcase />, title: "10.000+", desc: "Việc làm đang tuyển" },
                    { icon: <Users />, title: "5.000+", desc: "Doanh nghiệp" },
                    { icon: <CheckCircle />, title: "98%", desc: "Ứng viên hài lòng" },
                    { icon: <Briefcase />, title: "24/7", desc: "Hỗ trợ tuyển dụng" },
                ].map((item, index) => (
                    <Reveal key={index} delay={index * 120}>
                        <Stat {...item} />
                    </Reveal>
                ))}
            </section>


            {/* FEATURE */}
            {/* FEATURE */}
            <section className="bg-white">
                <div className="max-w-7xl mx-auto px-6 py-20">
                    <Reveal>
                        <h2 className="text-3xl font-bold text-center text-gray-800">
                            Vì sao nên chọn nền tảng của chúng tôi?
                        </h2>
                    </Reveal>

                    <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
                        <Reveal delay={0}>
                            <Feature
                                title="Ứng tuyển nhanh"
                                desc="Chỉ vài cú click để gửi CV đến nhà tuyển dụng."
                            />
                        </Reveal>

                        <Reveal delay={150}>
                            <Feature
                                title="Doanh nghiệp uy tín"
                                desc="Hợp tác cùng các công ty lớn trong và ngoài nước."
                            />
                        </Reveal>

                        <Reveal delay={300}>
                            <Feature
                                title="Quản lý hồ sơ thông minh"
                                desc="Theo dõi trạng thái ứng tuyển dễ dàng."
                            />
                        </Reveal>
                    </div>
                </div>
            </section>
            <Reveal>
                 <JobList/>
            </Reveal>
           



            {/* CTA */}
            <section className="bg-indigo-600 text-white">
                <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <h2 className="text-3xl font-bold">
                        Sẵn sàng cho công việc mơ ước?
                    </h2>
                    <p className="mt-4 text-indigo-200">
                        Tạo hồ sơ ngay hôm nay và bắt đầu hành trình sự nghiệp của bạn.
                    </p>

                    <button className="mt-8 bg-white text-indigo-600 px-10 py-4 rounded-xl font-semibold hover:bg-indigo-50">
                        Bắt đầu ngay
                    </button>
                </div>
            </section>
        </div>
    );
}

/* ---------- COMPONENT PHỤ ---------- */

function Stat({ icon, title, desc }) {
    return (
        <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
            <p className="text-gray-500 mt-2">{desc}</p>
        </div>
    );
}

function Feature({ title, desc }) {
    return (
        <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
            <p className="mt-3 text-gray-600">{desc}</p>
        </div>
    );
}
