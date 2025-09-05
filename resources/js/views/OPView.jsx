import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProposalList from '../components/Proposals/ProposalList';

const OPView = () => {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const response = await api.get('/proposals?status=approved');
      setProposals(response.data);
    } catch (error) {
      console.error('Error fetching proposals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinalApprove = async (proposalId) => {
    try {
      await api.post(`/proposals/${proposalId}/final-approve`);
      fetchProposals();
    } catch (error) {
      console.error('Error final approving proposal:', error);
    }
  };

  if (loading) return <div className="loading">Loading proposals...</div>;

  return (
    <div className="view-container">
      <h1>Office of the President Dashboard</h1>
      <p>Final Proposal Approval</p>
      
      <div className="proposals-section">
        <h2>Approved Proposals for Final Review</h2>
        <ProposalList 
          proposals={proposals} 
          onFinalApprove={handleFinalApprove}
          showFinalApproveAction={true}
        />
      </div>
    </div>
  );
};

export default OPView;