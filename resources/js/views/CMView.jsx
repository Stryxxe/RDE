import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProposalList from '../components/Proposals/ProposalList';

const CMView = () => {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const response = await api.get('/proposals?status=endorsed');
      setProposals(response.data);
    } catch (error) {
      console.error('Error fetching proposals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (proposalId) => {
    try {
      await api.post(`/proposals/${proposalId}/approve`);
      fetchProposals();
    } catch (error) {
      console.error('Error approving proposal:', error);
    }
  };

  if (loading) return <div className="loading">Loading proposals...</div>;

  return (
    <div className="view-container">
      <h1>Campus Management Dashboard</h1>
      <p>Proposal Approval Management</p>
      
      <div className="proposals-section">
        <h2>Endorsed Proposals for Approval</h2>
        <ProposalList 
          proposals={proposals} 
          onApprove={handleApprove}
          showApproveAction={true}
        />
      </div>
    </div>
  );
};

export default CMView;