import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProposalList from '../components/Proposals/ProposalList';

const OSUURUView = () => {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const response = await api.get('/proposals?status=final_approved');
      setProposals(response.data);
    } catch (error) {
      console.error('Error fetching proposals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImplement = async (proposalId) => {
    try {
      await api.post(`/proposals/${proposalId}/implement`);
      fetchProposals();
    } catch (error) {
      console.error('Error implementing proposal:', error);
    }
  };

  if (loading) return <div className="loading">Loading proposals...</div>;

  return (
    <div className="view-container">
      <h1>University Services Unit Dashboard</h1>
      <p>Proposal Implementation Management</p>
      
      <div className="proposals-section">
        <h2>Final Approved Proposals for Implementation</h2>
        <ProposalList 
          proposals={proposals} 
          onImplement={handleImplement}
          showImplementAction={true}
        />
      </div>
    </div>
  );
};

export default OSUURUView;