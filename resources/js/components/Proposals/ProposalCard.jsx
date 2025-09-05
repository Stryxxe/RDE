import React from 'react';

const ProposalCard = ({
  proposal,
  onEndorse,
  onApprove,
  onFinalApprove,
  onImplement,
  onReview,
  showEndorseAction = false,
  showApproveAction = false,
  showFinalApproveAction = false,
  showImplementAction = false,
  showReviewAction = false,
  showEditAction = false,
  showStatus = false
}) => {
  return (
    <div className="proposal-card">
      <h3>{proposal.researchTitle}</h3>
      
      {showStatus && proposal.status && (
        <p className="proposal-status">Status: {proposal.status.status}</p>
      )}
      
      <p className="proposal-date">
        Submitted: {new Date(proposal.uploadedAt).toLocaleDateString()}
      </p>
      
      <p className="proposal-author">
        By: {proposal.user?.firstName} {proposal.user?.lastName}
      </p>

      <div className="proposal-actions">
        {showEndorseAction && (
          <button 
            className="btn btn-primary"
            onClick={() => onEndorse(proposal.proposalID)}
          >
            Endorse
          </button>
        )}
        
        {showApproveAction && (
          <button 
            className="btn btn-success"
            onClick={() => onApprove(proposal.proposalID)}
          >
            Approve
          </button>
        )}
        
        {showFinalApproveAction && (
          <button 
            className="btn btn-success"
            onClick={() => onFinalApprove(proposal.proposalID)}
          >
            Final Approve
          </button>
        )}
        
        {showImplementAction && (
          <button 
            className="btn btn-info"
            onClick={() => onImplement(proposal.proposalID)}
          >
            Implement
          </button>
        )}
        
        {showReviewAction && (
          <button 
            className="btn btn-warning"
            onClick={() => onReview(proposal)}
          >
            Review
          </button>
        )}
        
        {showEditAction && proposal.status?.status === 'Draft' && (
          <button className="btn btn-secondary">
            Edit
          </button>
        )}
        
        <button className="btn btn-outline">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProposalCard;