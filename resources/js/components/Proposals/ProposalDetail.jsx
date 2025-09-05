import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const ProposalDetail = ({ proposalId, onClose }) => {
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    fetchProposalDetails();
  }, [proposalId]);

  const fetchProposalDetails = async () => {
    try {
      const response = await api.get(`/proposals/${proposalId}`);
      setProposal(response.data);
    } catch (error) {
      console.error('Error fetching proposal details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading proposal details...</div>;
  if (!proposal) return <div>Proposal not found</div>;

  return (
    <div className="modal-overlay">
      <div className="modal-content large">
        <div className="modal-header">
          <h2>Proposal Details</h2>
          <button onClick={onClose} className="close-btn">&times;</button>
        </div>

        <div className="proposal-detail">
          <div className="detail-tabs">
            <button 
              className={activeTab === 'details' ? 'active' : ''}
              onClick={() => setActiveTab('details')}
            >
              Details
            </button>
            <button 
              className={activeTab === 'files' ? 'active' : ''}
              onClick={() => setActiveTab('files')}
            >
              Files
            </button>
            <button 
              className={activeTab === 'reviews' ? 'active' : ''}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
            <button 
              className={activeTab === 'timeline' ? 'active' : ''}
              onClick={() => setActiveTab('timeline')}
            >
              Timeline
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'details' && (
              <div className="details-content">
                <h3>{proposal.researchTitle}</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Status:</label>
                    <span className={`status-badge status-${proposal.status?.status.toLowerCase().replace(' ', '-')}`}>
                      {proposal.status?.status}
                    </span>
                  </div>
                  <div className="detail-item">
                    <label>Submitted by:</label>
                    <span>{proposal.user?.firstName} {proposal.user?.lastName}</span>
                  </div>
                  <div className="detail-item">
                    <label>Submitted on:</label>
                    <span>{new Date(proposal.uploadedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <label>Department:</label>
                    <span>{proposal.user?.department?.name}</span>
                  </div>
                </div>

                {proposal.matrixOfCompliance && (
                  <div className="compliance-matrix">
                    <h4>Compliance Matrix</h4>
                    <div className="matrix-grid">
                      {Object.entries(proposal.matrixOfCompliance).map(([key, value]) => (
                        <div key={key} className="matrix-item">
                          <label>{key}:</label>
                          <span>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'files' && (
              <div className="files-content">
                <h4>Attached Files</h4>
                {proposal.files && proposal.files.length > 0 ? (
                  <div className="files-list">
                    {proposal.files.map(file => (
                      <div key={file.fileID} className="file-item">
                        <span className="file-name">{file.fileName}</span>
                        <span className="file-type">{file.fileType}</span>
                        <span className="file-date">{new Date(file.uploadDate).toLocaleDateString()}</span>
                        <button className="btn btn-sm btn-primary">Download</button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No files attached</p>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                <h4>Reviews</h4>
                {proposal.reviews && proposal.reviews.length > 0 ? (
                  <div className="reviews-list">
                    {proposal.reviews.map(review => (
                      <div key={review.reviewID} className="review-item">
                        <div className="review-header">
                          <span className="reviewer">{review.reviewer?.firstName} {review.reviewer?.lastName}</span>
                          <span className={`decision decision-${review.decision?.decision.toLowerCase()}`}>
                            {review.decision?.decision}
                          </span>
                          <span className="review-date">{new Date(review.reviewedAt).toLocaleDateString()}</span>
                        </div>
                        {review.remarks && (
                          <div className="review-remarks">
                            <p>{review.remarks}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No reviews yet</p>
                )}
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="timeline-content">
                <h4>Proposal Timeline</h4>
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-date">{new Date(proposal.uploadedAt).toLocaleDateString()}</div>
                    <div className="timeline-content">
                      <h5>Proposal Submitted</h5>
                      <p>Initial submission by {proposal.user?.firstName} {proposal.user?.lastName}</p>
                    </div>
                  </div>
                  
                  {proposal.reviews?.map(review => (
                    <div key={review.reviewID} className="timeline-item">
                      <div className="timeline-date">{new Date(review.reviewedAt).toLocaleDateString()}</div>
                      <div className="timeline-content">
                        <h5>Review Completed</h5>
                        <p>By {review.reviewer?.firstName} {review.reviewer?.lastName}</p>
                        <p>Decision: {review.decision?.decision}</p>
                      </div>
                    </div>
                  ))}

                  {proposal.endorsement && (
                    <div className="timeline-item">
                      <div className="timeline-date">{new Date(proposal.endorsement.endorsedAt).toLocaleDateString()}</div>
                      <div className="timeline-content">
                        <h5>Proposal Endorsed</h5>
                        <p>Officially endorsed for approval</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalDetail;