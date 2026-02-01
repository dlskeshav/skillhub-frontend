import apiClient from './api';

// Auth Services
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
};

// Job Services
export const jobService = {
  getAllJobs: () => apiClient.get('/jobs'),
  getJobDetails: (jobId) => apiClient.get(`/jobs/${jobId}`),
};

// Company Services
export const companyService = {
  createJob: (data) => apiClient.post('/company/jobs', data),
  getCompanyJobs: () => apiClient.get('/company/jobs'),
  getJobApplications: (jobId) => apiClient.get(`/company/jobs/${jobId}/applications`),
  getApplicationCount: (jobId) => apiClient.get(`/company/jobs/${jobId}/application-count`),
  getShortlistedCandidates: (jobId) => apiClient.get(`/company/jobs/${jobId}/shortlisted`),
};

// Applicant Services
export const applicantService = {
  applyForJob: (jobId) => apiClient.post(`/applicant/jobs/${jobId}/apply`),
  getMyApplications: () => apiClient.get('/applicant/applications'),
  getApplicationDetails: (applicationId) => apiClient.get(`/applicant/applications/${applicationId}`),
  uploadResume: (formData) => apiClient.post('/applicant/resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getDashboard: () => apiClient.get('/applicant/dashboard'),
};

// Assessment Services
export const assessmentService = {
  createAssignment: (data) => apiClient.post('/assessment/create', data),
  getAssignment: (assignmentId) => apiClient.get(`/assessment/${assignmentId}`),
  submitAssignment: (data) => apiClient.post('/assessment/submit', data),
  getSubmission: (submissionId) => apiClient.get(`/assessment/submission/${submissionId}`),
};

// Admin Services
export const adminService = {
  getAllCompanies: () => apiClient.get('/admin/companies'),
  getPendingVerifications: () => apiClient.get('/admin/companies/pending'),
  verifyCompany: (userId, status) => apiClient.put(`/admin/companies/${userId}/verify`, { status }),
  getPlatformAnalytics: () => apiClient.get('/admin/analytics'),
  deactivateJob: (jobId) => apiClient.put(`/admin/jobs/${jobId}/deactivate`),
};
