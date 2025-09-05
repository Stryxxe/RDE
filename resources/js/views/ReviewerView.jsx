import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ReviewList from '../components/Reviews/ReviewList';
import ReviewForm from '../components/Reviews/ReviewForm';

const ReviewerView = () => {
  const [proposals, setProposals] = useState([]);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchProposals = async () => {
    try {
      const response = await api.get('/proposals?status=under_review');
      setProposals(response.data);
    } catch (error) {
      console.error('Error fetching proposals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = (proposal) => {
    setSelectedProposal(proposal);
    setShowReviewForm(true);
  };

  const handleSubmitReview = async (reviewData) => {
    try {
      await api.post('/reviews', {
        ...reviewData,
        proposalID: selectedProposal.proposalID
      });
      setShowReviewForm(false);
      setSelectedProposal(null);
      fetchProposals();
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  if (loading) return <div className="loading">Loading proposals...</div>;

  return (
    <div className="view-container">
      <h1>Reviewer Dashboard</h1>
      <p>Proposal Evaluation and Review</p>

      {showReviewForm && selectedProposal && (
        <ReviewForm
          proposal={selectedProposal}
          onSubmit={handleSubmitReview}
          onCancel={() => {
            setShowReviewForm(false);
            setSelectedProposal(null);
          }}
        />
      )}

      <div className="proposals-section">
        <h2>Proposals for Review</h2>
        <ReviewList 
          proposals={proposals} 
          onReview={handleReview}
          showReviewAction={true}
        />
      </div>
    </div>
  );
};

export default ReviewerView;