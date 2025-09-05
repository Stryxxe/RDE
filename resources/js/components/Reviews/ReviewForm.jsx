import React, { useState } from 'react';
import api from '../../services/api';

const ReviewForm = ({ proposal, onSubmit, onCancel }) => {
  const [reviewData, setReviewData] = useState({
    remarks: '',
    decisionID: '', // 1: Approved, 2: Rejected, 3: Revisions Required
    matrixOfCompliance: {}
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReviewData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMatrixChange = (section, value) => {
    setReviewData(prev => ({
      ...prev,
      matrixOfCompliance: {
        ...prev.matrixOfCompliance,
        [section]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await onSubmit(reviewData);
    } catch (error) {
      setError('Failed to submit review. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const complianceSections = [
    { id: 'methodology', label: 'Methodology', description: 'Is the research methodology sound?' },
    { id: 'feasibility', label: 'Feasibility', description: 'Is the proposal feasible to implement?' },
    { id: 'budget', label: 'Budget', description: 'Is the budget reasonable and justified?' },
    { id: 'timeline', label: 'Timeline', description: 'Is the timeline realistic?' },
    { id: 'impact', label: 'Impact', description: 'What is the potential impact of this research?' }
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Review Proposal: {proposal.researchTitle}</h2>
          <button onClick={onCancel} className="close-btn">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="review-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-section">
            <h3>Compliance Matrix</h3>
            {complianceSections.map(section => (
              <div key={section.id} className="matrix-item">
                <label>
                  <strong>{section.label}:</strong>
                  <p className="section-description">{section.description}</p>
                  <select
                    value={reviewData.matrixOfCompliance[section.id] || ''}
                    onChange={(e) => handleMatrixChange(section.id, e.target.value)}
                    className="matrix-select"
                  >
                    <option value="">Select rating</option>
                    <option value="excellent">Excellent (5)</option>
                    <option value="good">Good (4)</option>
                    <option value="satisfactory">Satisfactory (3)</option>
                    <option value="needs_improvement">Needs Improvement (2)</option>
                    <option value="poor">Poor (1)</option>
                  </select>
                </label>
              </div>
            ))}
          </div>

          <div className="form-section">
            <h3>Decision</h3>
            <div className="decision-options">
              <label className="radio-label">
                <input
                  type="radio"
                  name="decisionID"
                  value="1"
                  checked={reviewData.decisionID === '1'}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                Approve
              </label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="decisionID"
                  value="2"
                  checked={reviewData.decisionID === '2'}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                Reject
              </label>

              <label className="radio-label">
                <input
                  type="radio"
                  name="decisionID"
                  value="3"
                  checked={reviewData.decisionID === '3'}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                Revisions Required
              </label>
            </div>
          </div>

          <div className="form-section">
            <label htmlFor="remarks">Remarks/Comments</label>
            <textarea
              id="remarks"
              name="remarks"
              value={reviewData.remarks}
              onChange={handleChange}
              placeholder="Provide detailed feedback and comments..."
              rows="5"
              className="remarks-textarea"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading || !reviewData.decisionID}
            >
              {isLoading ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;