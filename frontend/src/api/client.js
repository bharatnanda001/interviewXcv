import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await axios.post(`${API_BASE_URL}/upload-resume`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const analyzeResume = async (resumeText) => {
  const response = await apiClient.post('/analyze-resume', { resume_text: resumeText });
  return response.data;
};

export const matchJobDescription = async (resumeText, jobDescription) => {
  const response = await apiClient.post('/match-job-description', {
    resume_text: resumeText,
    job_description: jobDescription,
  });
  return response.data;
};

export const analyzeLinkedIn = async (profileText) => {
  const response = await apiClient.post('/analyze-linkedin', { profile_text: profileText });
  return response.data;
};

export default apiClient;
