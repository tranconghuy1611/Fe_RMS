import { MapPin, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function JobCard({ job }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-gray-800">
        {job.title}
      </h3>

      <p className="mt-2 text-gray-600 line-clamp-2">
        {job.description}
      </p>

      <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <MapPin size={16} /> {job.location}
        </span>
        <span className="flex items-center gap-1">
          <Briefcase size={16} /> {job.level}
        </span>
      </div>

      <button
        onClick={() => navigate(`/apply/${job.id}`)}
        className="mt-6 w-full bg-indigo-600 text-white py-2.5 rounded-xl hover:bg-indigo-700"
      >
        Ứng tuyển ngay
      </button>

    </div>
  );
}
