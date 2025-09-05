import React, { useState } from 'react';
import api from '../../services/api';

const ProposalForm = ({ onSubmit, onCancel, initialData = {} }) => {
  const [formData, setFormData] = useState({
    researchTitle: initialData.researchTitle || '',
    revisionFile: null,
    matrixOfCompliance: initialData.matrixOfCompliance || {}
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      revisionFile: e.target.files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const submitData = new FormData();
      submitData.append('researchTitle', formData.researchTitle);
      submitData.append('matrixOfCompliance', JSON.stringify(formData.matrixOfCompliance));
      
      if (formData.revisionFile) {
        submitData.append('revisionFile', formData.revisionFile);
      }

      await onSubmit(submitData);
    } catch (error) {
      setError('Failed to submit proposal. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{initialData.proposalID ? 'Edit Proposal' : 'Create New Proposal'}</h2>
          <button onClick={onCancel} className="close-btn">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="proposal-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="researchTitle">Research Title *</label>
            <input
              type="text"
              id="researchTitle"
              name="researchTitle"
              value={formData.researchTitle}
              onChange={handleChange}
              required
              placeholder="Enter the title of your research proposal"
            />
          </div>

          <div className="form-group">
            <label htmlFor="revisionFile">Revision File (Optional)</label>
            <input
              type="file"
              id="revisionFile"
              name="revisionFile"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
            />
            <small>Accepted formats: PDF, DOC, DOCX (Max 10MB)</small>
          </div>

          <div className="form-group">
            <label>Compliance Checklist</label>
            <div className="checklist">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Research objectives are clearly defined
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Methodology is appropriate and well-described
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Budget is reasonable and justified
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Timeline is realistic
              </label>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span className="checkmark"></span>
                Ethical considerations are addressed
              </label>
            </div>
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
              disabled={isLoading || !formData.researchTitle}
            >
              {isLoading ? 'Submitting...' : 'Submit Proposal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProposalForm;