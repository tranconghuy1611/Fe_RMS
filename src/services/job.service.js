import api from "./api";

export const getJobs = (params = {}) => {
  return api.get("/jobs", { params });
};

export const applyJob = (jobId, candidateId) => {
  return api.post(`/jobs/${jobId}/apply`, {
    candidateId,
  });
};
