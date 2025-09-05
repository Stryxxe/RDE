// src/views/RDDView.jsx
import React, { useState, useEffect } from 'react';
import { BiSearch, BiShow, BiX } from 'react-icons/bi';
import { DollarSign } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import api, { handleApiError } from '../services/api';

const RDDView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Title');
  const [proposals, setProposals] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    underReview: 0,
    completed: 0,
    funding: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProposals();
    fetchStats();
  }, []);

  const fetchProposals = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/proposals');
      setProposals(response.data);
    } catch (error) {
      console.error('Error fetching proposals:', error);
      setError(handleApiError(error));
      // Fallback data if API fails
      setProposals([
        {
          id: 'PRO-2025-00029',
          title: 'AI-Powered Educational Assessment Tools',
          author: 'Prof. Michael Chen',
          college: 'College of Computer Science',
          status: 'Under Review',
          progress: 20,
          submittedDate: '4/2/2025',
          funding: '₱600,000',
          priority: 'High Priority',
          description: 'This research aims to develop AI-powered tools for educational assessment that can provide personalized feedback to students and teachers.',
          objectives: [
            'Develop AI algorithms for educational assessment',
            'Create a user-friendly interface for teachers',
            'Validate the tool through pilot studies'
          ],
          methodology: 'The study will use machine learning techniques with educational data to develop assessment models.',
          expectedOutcomes: 'A reliable AI-powered assessment tool for educational institutions.'
        },
        {
          id: 'PRO-2025-00025',
          title: 'ARAY KO: Identifying pain through eye contact',
          author: 'Dr. Nico Eslawan',
          college: 'College of Engineering',
          status: 'Completed',
          progress: 100,
          submittedDate: '1/15/2025',
          funding: '₱500,000',
          priority: 'High Priority',
          description: 'This research focuses on developing a system that can identify pain levels through eye contact analysis.',
          objectives: [
            'Develop computer vision algorithms for eye analysis',
            'Correlate eye movements with pain indicators',
            'Create a non-invasive pain assessment tool'
          ],
          methodology: 'The study will use computer vision and machine learning to analyze eye movements and correlate them with known pain indicators.',
          expectedOutcomes: 'A non-invasive tool for pain assessment in clinical settings.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      setError(null);
      const response = await api.get('/proposals/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setError(handleApiError(error));
      // Fallback stats if API fails
      setStats({
        total: 49,
        underReview: 18,
        completed: 31,
        funding: 2500000
      });
    }
  };

  const handleEndorse = async (proposalId) => {
    try {
      setError(null);
      await api.post(`/proposals/${proposalId}/endorse`);
      // Refresh the data
      fetchProposals();
      fetchStats();
      
      // Close modal if open
      if (showModal) {
        setShowModal(false);
        setSelectedProposal(null);
      }
    } catch (error) {
      console.error('Error endorsing proposal:', error);
      setError(handleApiError(error));
    }
  };

  const handleViewDetails = (proposal) => {
    setSelectedProposal(proposal);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProposal(null);
  };

  // Close modal when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.keyCode === 27) {
        closeModal();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const statsData = [
    {
      number: stats.total.toString(),
      label: 'Total of Submitted Proposals'
    },
    {
      number: stats.underReview.toString(),
      label: 'Under Review'
    },
    {
      number: stats.completed.toString(),
      label: 'Done/Utilized Proposals'
    }
  ];

  const filteredProposals = proposals.filter(research =>
    research.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    research.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    research.college.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Under Review':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Ongoing':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getProgressColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500';
      case 'Under Review':
        return 'bg-red-500';
      case 'Ongoing':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  // Proposal Detail Modal Component
  const ProposalDetailModal = () => {
    if (!showModal || !selectedProposal) return null;

    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={handleBackdropClick}
      >
        <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-red-800 to-orange-600 text-white">
            <h2 className="text-2xl font-bold">Proposal Details</h2>
            <button
              onClick={closeModal}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <BiX className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedProposal.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span>ID: {selectedProposal.id}</span>
                <span>•</span>
                <span>Submitted: {selectedProposal.submittedDate}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">Basic Information</h3>
                <div className="space-y-2">
                  <p><span className="font-medium">Author:</span> {selectedProposal.author}</p>
                  <p><span className="font-medium">College:</span> {selectedProposal.college}</p>
                  <p><span className="font-medium">Status:</span> 
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusClass(selectedProposal.status)}`}>
                      {selectedProposal.status}
                    </span>
                  </p>
                  <p><span className="font-medium">Priority:</span> {selectedProposal.priority}</p>
                  <p><span className="font-medium">Funding:</span> {selectedProposal.funding}</p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">Progress</h3>
                <div className="mb-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(selectedProposal.status)}`}
                      style={{ width: `${selectedProposal.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">{selectedProposal.progress}% complete</div>
                </div>
                
                {selectedProposal.status === 'Under Review' && (
                  <button 
                    onClick={() => handleEndorse(selectedProposal.id)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors duration-150 shadow-md"
                  >
                    Endorse Proposal
                  </button>
                )}
              </div>
            </div>

            {selectedProposal.description && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-2">Description</h3>
                <p className="text-gray-700">{selectedProposal.description}</p>
              </div>
            )}

            {selectedProposal.objectives && selectedProposal.objectives.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-2">Objectives</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 pl-4">
                  {selectedProposal.objectives.map((objective, index) => (
                    <li key={index} className="pl-2">{objective}</li>
                  ))}
                </ul>
              </div>
            )}

            {selectedProposal.methodology && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-2">Methodology</h3>
                <p className="text-gray-700">{selectedProposal.methodology}</p>
              </div>
            )}

            {selectedProposal.expectedOutcomes && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 border-b pb-2">Expected Outcomes</h3>
                <p className="text-gray-700">{selectedProposal.expectedOutcomes}</p>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end p-6 border-t border-gray-200 bg-gray-50">
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md font-medium hover:bg-gray-400 transition-colors duration-150"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading proposals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mx-6 mt-6">
          <span className="block sm:inline">{error}</span>
          <button
            className="absolute top-0 right-0 p-3"
            onClick={() => setError(null)}
          >
            <BiX className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Proposal Detail Modal */}
      <ProposalDetailModal />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900">
            Research Project Tracker
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Monitor and manage all research projects with comprehensive tracking and analytics
          </p>
        </div>
      </div>

      {/* Statistics Cards Section */}
      <div className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              number={stat.number}
              label={stat.label}
            />
          ))}
          
          {/* Total Funding Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Total Funding</p>
                <p className="text-2xl font-bold text-red-600">₱{stats.funding.toLocaleString()}</p>
                <p className="text-sm text-gray-600 font-medium mt-1">
                  Research investment
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-xl">
                <DollarSign className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Research Projects</h1>
            <p className="text-gray-600">Comprehensive list of all research initiatives</p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="Title">Title</option>
              <option value="Author">Author</option>
              <option value="Status">Status</option>
              <option value="Date">Date</option>
            </select>
            <span className="text-gray-500">↑</span>
          </div>
        </div>
        
        <div className="relative max-w-md">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-10 py-2 bg-gray-100 rounded-lg text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
          />
          <BiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg" />
        </div>
      </div>

      {/* Research Projects Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Table Header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_120px] gap-4 p-4 border-b border-gray-200 font-semibold text-gray-700">
            <div>Project Details</div>
            <div>Author & Research Center</div>
            <div>Status & Progress</div>
            <div>Funding</div>
            <div>Actions</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {filteredProposals.map((research, index) => (
              <div key={index} className="grid grid-cols-[2fr_1fr_1fr_1fr_120px] gap-4 p-4 hover:bg-gray-50 transition-colors duration-150">
                {/* Project Details */}
                <div>
                  <div 
                    className="font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
                    onClick={() => handleViewDetails(research)}
                  >
                    {research.title}
                  </div>
                  <div className="text-sm text-gray-600">ID: {research.id}</div>
                  <div className="text-sm text-gray-600">Submitted: {research.submittedDate}</div>
                </div>

                {/* Author & College */}
                <div>
                  <div className="font-medium text-gray-900">{research.author}</div>
                  <div className="text-sm text-gray-600">{research.college}</div>
                </div>

                {/* Status & Progress */}
                <div>
                  <div className="mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusClass(research.status)}`}>
                      {research.status}
                    </span>
                  </div>
                  <div className="mb-1">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getProgressColor(research.status)} transition-all duration-300`}
                        style={{ width: `${research.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-600">{research.progress}% complete</div>
                </div>

                {/* Funding */}
                <div>
                  <div className="font-bold text-gray-900">{research.funding}</div>
                  <div className="text-sm text-gray-600">{research.priority}</div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => handleViewDetails(research)}
                    className="border border-red-500 text-red-500 bg-white px-3 py-1 rounded text-sm font-medium hover:bg-red-50 transition-colors duration-150 flex items-center gap-1"
                  >
                    <BiShow className="text-sm" />
                    View Details
                  </button>
                  {research.status === 'Under Review' && (
                    <button 
                      onClick={() => handleEndorse(research.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-green-700 transition-colors duration-150"
                    >
                      Endorse
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RDDView;