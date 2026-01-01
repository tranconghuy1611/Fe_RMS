import api from "./api";

export const uploadCandidate = (formData) => {
    return api.post("/candidates", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
        skipAuth: true,
    });
};
