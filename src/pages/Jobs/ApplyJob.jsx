import { useParams } from "react-router-dom";
import {
    User,
    Mail,
    Phone,
    UploadCloud,
    ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { uploadCandidate } from "../../services/candidate.service";
import { applyJob } from "../../services/job.service";
import { toast } from "sonner";

export default function ApplyJob() {
    const { jobId } = useParams();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [cvFile, setCvFile] = useState(null);
    const [fileName, setFileName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!fullName || !email || !phone || !cvFile) {
            toast.error("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("fullName", fullName);
            formData.append("email", email);
            formData.append("phone", phone);
            formData.append("cvFile", cvFile); // ✅ SỬA Ở ĐÂY

            const res = await uploadCandidate(formData);
            console.log("UPLOAD CANDIDATE RESPONSE:", res);
            const candidateId = res.data.data.id;

            if (!candidateId) {
                throw new Error("Không lấy được candidateId");
            }

            await applyJob(jobId, candidateId);

            toast.success("Ứng tuyển thành công 🎉", {
                description: "Nhà tuyển dụng sẽ sớm liên hệ với bạn",
            });

            // reset
            setFullName("");
            setEmail("");
            setPhone("");
            setCvFile(null);
            setFileName("");

        } catch (err) {
            console.error(err);
            toast.error("Ứng tuyển thất bại", {
                description: err.response?.data?.message || err.message,
            });
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-[calc(100vh-120px)]
      bg-gradient-to-br from-indigo-100 via-white to-blue-100
      flex items-center justify-center px-6 py-20"
        >
            <div className="relative w-full max-w-3xl bg-white
        rounded-[32px]
        shadow-[0_25px_80px_rgba(0,0,0,0.18)]
        p-10 lg:p-14 overflow-hidden"
            >
                <div className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl" />

                {/* Header */}
                <div className="relative text-center mb-12">
                    <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold
            text-indigo-700 bg-indigo-100 rounded-full">
                        JOB APPLICATION
                    </span>
                    <h1 className="text-4xl font-extrabold text-gray-900">
                        Ứng tuyển công việc
                    </h1>
                    <p className="mt-3 text-gray-600 text-lg">
                        Mã công việc <span className="font-semibold">#{jobId}</span>
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-7 relative">

                    {/* Full name */}
                    <Input
                        icon={User}
                        label="Họ và tên"
                        value={fullName}
                        onChange={setFullName}
                    />

                    {/* Email */}
                    <Input
                        icon={Mail}
                        label="Email"
                        type="email"
                        value={email}
                        onChange={setEmail}
                    />

                    {/* Phone */}
                    <Input
                        icon={Phone}
                        label="Số điện thoại"
                        type="tel"
                        value={phone}
                        onChange={setPhone}
                    />

                    {/* Upload CV */}
                    <label className="relative flex flex-col items-center justify-center
            border-2 border-dashed border-gray-300
            rounded-2xl p-10 text-center
            hover:border-indigo-500 hover:bg-indigo-50/40
            transition cursor-pointer"
                    >
                        <UploadCloud className="w-12 h-12 text-indigo-500 mb-4" />
                        <p className="font-semibold text-gray-800 text-lg">
                            {fileName || "Tải CV của bạn"}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            PDF, DOCX · Tối đa 5MB
                        </p>

                        <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={(e) => {
                                setCvFile(e.target.files[0]);
                                setFileName(e.target.files[0]?.name || "");
                            }}
                        />
                    </label>

                    <div className="flex items-center gap-3 text-gray-500 text-sm">
                        <ShieldCheck className="w-5 h-5 text-indigo-500" />
                        Thông tin của bạn được bảo mật
                    </div>

                    <button
                        disabled={loading}
                        className="w-full py-5
            bg-gradient-to-r from-indigo-600 to-blue-600
            text-white text-xl font-bold
            rounded-2xl shadow-xl
            hover:from-indigo-700 hover:to-blue-700
            transition"
                    >
                        {loading ? "Đang gửi..." : "Gửi hồ sơ ứng tuyển 🚀"}
                    </button>
                </form>
            </div>
        </div>
    );
}

/* Reusable input */
function Input({ icon: Icon, label, value, onChange, type = "text" }) {
    return (
        <div className="relative group">
            <Icon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                required
                placeholder=" "
                className="peer w-full pl-14 pr-4 py-5
          border border-gray-200 rounded-2xl
          bg-gray-50 text-lg"
            />
            <label className="absolute left-14 top-1/2 -translate-y-1/2
        text-gray-500 text-base
        peer-focus:top-2 peer-focus:text-sm
        peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-sm">
                {label}
            </label>
        </div>
    );
}
