import React from 'react';
import ProposalCard from '../Proposals/ProposalCard';

const ReviewList = ({ proposals, onReview, showReviewAction = false }) => {
  if (proposals.length === 0) {
    return (
      <div className="empty-state">
        <h3>No proposals available for review</h3>
        <p>All proposals have been reviewed or are not yet submitted for review.</p>
      </div>
    );
  }

  return (
    <div className="review-list">
      <div className="proposals-grid">
        {proposals.map(proposal => (
          <ProposalCard
            key={proposal.proposalID}
            proposal={proposal}
            onReview={onReview}
            showReviewAction={showReviewAction}
            showStatus={true}
          />
        ))}
      </div>

      <div className="review-stats">
        <h4>Review Statistics</h4>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">{proposals.length}</span>
            <span className="stat-label">Total for Review</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {proposals.filter(p => p.reviews && p.reviews.length > 0).length}
            </span>
            <span className="stat-label">Reviewed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {proposals.filter(p => !p.reviews || p.reviews.length === 0).length}
            </span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewList;