import React, { useState, useEffect } from 'react';
import { applicantService, jobService } from '../services';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ApplicantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resumeFile, setResumeFile] = useState(null);
  const [activeTab, setActiveTab] = useState('jobs');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobsRes, applicationsRes, dashboardRes] = await Promise.all([
        jobService.getAllJobs(),
        applicantService.getMyApplications(),
        applicantService.getDashboard(),
      ]);

      setJobs(jobsRes.data.jobs);
      setApplications(applicationsRes.data.applications);
      setDashboard(dashboardRes.data.dashboard);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleApplyJob = async (jobId, currentSubmissions, maxSubmissions) => {
    if (currentSubmissions >= maxSubmissions) {
      alert('This job posting is full');
      return;
    }

    try {
      await applicantService.applyForJob(jobId);
      alert('Application submitted successfully!');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to apply');
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('resume', file);

    try {
      await applicantService.uploadResume(formData);
      alert('Resume uploaded successfully!');
      setResumeFile(file);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to upload resume');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">SkillHub - Applicant Portal</h1>
          <div className="space-x-4">
            <span className="text-gray-700">Welcome, {user?.firstName}</span>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`pb-2 px-4 ${activeTab === 'jobs' ? 'border-b-2 border-blue-500' : ''}`}
          >
            Browse Jobs
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`pb-2 px-4 ${activeTab === 'applications' ? 'border-b-2 border-blue-500' : ''}`}
          >
            My Applications
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`pb-2 px-4 ${activeTab === 'dashboard' ? 'border-b-2 border-blue-500' : ''}`}
          >
            Dashboard
          </button>
        </div>

        {activeTab === 'jobs' && (
          <div>
            <div className="mb-6 bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-bold mb-4">Upload Resume</h2>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="block w-full"
              />
              <p className="text-sm text-gray-600 mt-2">Upload your resume to apply for jobs (PDF or DOC)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map(job => (
                <div key={job._id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{job.jobTitle}</h3>
                  <p className="text-gray-600 mb-3 line-clamp-2">{job.jobDescription}</p>
                  
                  <div className="space-y-2 text-sm text-gray-700 mb-4">
                    <p><strong>Role ID:</strong> {job.roleId}</p>
                    <p><strong>Type:</strong> {job.jobType}</p>
                    <p><strong>Location:</strong> {job.location}</p>
                    <p><strong>Assessment:</strong> {job.assignmentType}</p>
                    <p className="text-blue-600 font-semibold">
                      Applications: {job.currentSubmissions}/{job.maxSubmissions}
                    </p>
                  </div>

                  <button
                    onClick={() => handleApplyJob(job._id, job.currentSubmissions, job.maxSubmissions)}
                    disabled={job.currentSubmissions >= job.maxSubmissions || !resumeFile}
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                  >
                    {!resumeFile ? 'Upload Resume First' : 'Apply Now'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">My Applications</h2>
            {applications.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No applications yet</p>
            ) : (
              <div className="space-y-4">
                {applications.map(app => (
                  <div key={app._id} className="bg-white p-6 rounded-lg shadow-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{app.jobId?.jobTitle}</h3>
                        <p className="text-gray-600">Status: <span className="font-semibold">{app.status}</span></p>
                        {app.score && <p className="text-green-600 font-semibold">Score: {app.score}%</p>}
                        {app.rank && <p className="text-blue-600">Rank: {app.rank}</p>}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                        {app.isShortlisted && <p className="text-green-600 font-semibold">✓ Shortlisted</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && dashboard && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Your Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <p className="text-gray-600">Total Applications</p>
                <p className="text-3xl font-bold text-blue-600">{dashboard.totalApplications}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <p className="text-gray-600">Evaluated</p>
                <p className="text-3xl font-bold text-green-600">{dashboard.evaluatedApplications}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <p className="text-gray-600">Shortlisted</p>
                <p className="text-3xl font-bold text-purple-600">{dashboard.shortlistedApplications}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <p className="text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-orange-600">{dashboard.averageScore}%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicantDashboard;
