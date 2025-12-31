import { useEffect, useState } from "react";
import { getJobs } from "../../services/job.service";
import JobCard from "./JobCard";
import Reveal from "../common/Reveal";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await getJobs({ page: 0, size: 6 });

        setJobs(res.data?.data?.content || []);
      } catch (err) {
        console.error("Fetch jobs failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Reveal>
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Việc làm mới nhất
          </h2>
        </Reveal>

        {loading ? (
          <p className="text-center mt-10 text-gray-500">
            Đang tải việc làm...
          </p>
        ) : (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
