import React, { useState, useEffect } from 'react';
import { companyService, assessmentService } from '../services';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import io from 'socket.io-client';

const CompanyDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');
  const [showJobForm, setShowJobForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [applicationCounts, setApplicationCounts] = useState({});

  const [jobForm, setJobForm] = useState({
    jobTitle: '',
    jobDescription: '',
    jobType: 'Full-time',
    assignmentType: 'MCQ',
    maxSubmissions: 100,
    requiredSkills: [],
    location: '',
  });

  useEffect(() => {
    // Initialize Socket.IO
    const newSocket = io('http://localhost:5000', {
      auth: {
        token: localStorage.getItem('token'),
      },
    });

    setSocket(newSocket);

    // Listen for real-time updates
    newSocket.on('applicationCountUpdate', (data) => {
      setApplicationCounts(prev => ({
        ...prev,
        [data.jobId]: {
          currentSubmissions: data.currentSubmissions,
          maxSubmissions: data.maxSubmissions,
        },
      }));
    });

    return () => newSocket.close();
  }, []);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await companyService.getCompanyJobs();
      setJobs(response.data.jobs);

      // Fetch application counts for each job
      response.data.jobs.forEach(async (job) => {
        const countRes = await companyService.getApplicationCount(job._id);
        setApplicationCounts(prev => ({
          ...prev,
          [job._id]: countRes.data,
        }));

        // Join socket room for this job
        socket?.emit('joinJob', job._id);
      });
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
    setLoading(false);
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      await companyService.createJob(jobForm);
      alert('Job posted successfully!');
      setJobForm({
        jobTitle: '',
        jobDescription: '',
        jobType: 'Full-time',
        assignmentType: 'MCQ',
        maxSubmissions: 100,
        requiredSkills: [],
        location: '',
      });
      setShowJobForm(false);
      fetchJobs();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create job');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setJobForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const viewApplications = (jobId) => {
    navigate(`/company/job/${jobId}/applications`);
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">SkillHub - Company Portal</h1>
          <div className="space-x-4">
            <span className="text-gray-700">Welcome, {user?.companyName}</span>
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
            My Jobs
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`pb-2 px-4 ${activeTab === 'create' ? 'border-b-2 border-blue-500' : ''}`}
          >
            Post Job
          </button>
        </div>

        {activeTab === 'jobs' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Posted Jobs</h2>
            {jobs.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No jobs posted yet</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map(job => (
                  <div key={job._id} className="bg-white p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{job.jobTitle}</h3>
                    <p className="text-gray-600 mb-3 line-clamp-2">{job.jobDescription}</p>

                    <div className="space-y-2 text-sm text-gray-700 mb-4">
                      <p><strong>Role ID:</strong> {job.roleId}</p>
                      <p><strong>Type:</strong> {job.jobType}</p>
                      <p><strong>Assessment:</strong> {job.assignmentType}</p>
                      <div className="bg-blue-50 p-3 rounded mt-2">
                        <p className="font-semibold text-blue-700">
                          Applications: {applicationCounts[job._id]?.currentSubmissions || job.currentSubmissions}/{applicationCounts[job._id]?.maxSubmissions || job.maxSubmissions}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">Live count - updates in real-time</p>
                      </div>
                    </div>

                    <button
                      onClick={() => viewApplications(job._id)}
                      className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 font-semibold"
                    >
                      View Applications & Shortlisted
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'create' && (
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">Post a New Job</h2>
            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Job Title</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={jobForm.jobTitle}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Job Description</label>
                <textarea
                  name="jobDescription"
                  value={jobForm.jobDescription}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Job Type</label>
                  <select
                    name="jobType"
                    value={jobForm.jobType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Assessment Type</label>
                  <select
                    name="assignmentType"
                    value={jobForm.assignmentType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option>MCQ</option>
                    <option>Coding</option>
                    <option>CaseStudy</option>
                    <option>Mixed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  value={jobForm.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Max Submissions</label>
                <input
                  type="number"
                  name="maxSubmissions"
                  value={jobForm.maxSubmissions}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600"
              >
                Post Job
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDashboard;
