import React from 'react';
import ProposalCard from './ProposalCard';

const ProposalList = ({ 
  proposals, 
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
  if (proposals.length === 0) {
    return <p>No proposals found.</p>;
  }

  return (
    <div className="proposals-grid">
      {proposals.map(proposal => (
        <ProposalCard
          key={proposal.proposalID}
          proposal={proposal}
          onEndorse={onEndorse}
          onApprove={onApprove}
          onFinalApprove={onFinalApprove}
          onImplement={onImplement}
          onReview={onReview}
          showEndorseAction={showEndorseAction}
          showApproveAction={showApproveAction}
          showFinalApproveAction={showFinalApproveAction}
          showImplementAction={showImplementAction}
          showReviewAction={showReviewAction}
          showEditAction={showEditAction}
          showStatus={showStatus}
        />
      ))}
    </div>
  );
};

export default ProposalList;