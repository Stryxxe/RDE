import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProposalList from '../components/Proposals/ProposalList';
import ProposalForm from '../components/Proposals/ProposalForm';

const ProponentView = () => {
  const [proposals, setProposals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const response = await api.get('/proposals');
      setProposals(response.data);
    } catch (error) {
      console.error('Error fetching proposals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProposal = async (proposalData) => {
    try {
      await api.post('/proposals', proposalData);
      setShowForm(false);
      fetchProposals();
    } catch (error) {
      console.error('Error creating proposal:', error);
    }
  };

  if (loading) return <div className="loading">Loading proposals...</div>;

  return (
    <div className="view-container">
      <div className="view-header">
        <h1>Proponent Dashboard</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'New Proposal'}
        </button>
      </div>

      {showForm && (
        <ProposalForm 
          onSubmit={handleCreateProposal}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="proposals-section">
        <h2>My Research Proposals</h2>
        <ProposalList 
          proposals={proposals} 
          showEditAction={true}
          showStatus={true}
        />
      </div>
    </div>
  );
};

export default ProponentView;