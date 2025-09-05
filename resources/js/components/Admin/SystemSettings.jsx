import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    systemName: 'Research Management System',
    maxFileSize: 10,
    allowedFileTypes: ['pdf', 'doc', 'docx'],
    reviewDeadline: 14,
    autoArchive: 365
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.post('/admin/settings', settings);
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="system-settings">
      <h2>System Settings</h2>
      
      <div className="settings-form">
        <div className="form-group">
          <label>System Name</label>
          <input
            type="text"
            name="systemName"
            value={settings.systemName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Maximum File Size (MB)</label>
          <input
            type="number"
            name="maxFileSize"
            value={settings.maxFileSize}
            onChange={handleChange}
            min="1"
            max="100"
          />
        </div>

        <div className="form-group">
          <label>Review Deadline (Days)</label>
          <input
            type="number"
            name="reviewDeadline"
            value={settings.reviewDeadline}
            onChange={handleChange}
            min="1"
            max="30"
          />
        </div>

        <div className="form-group">
          <label>Auto Archive After (Days)</label>
          <input
            type="number"
            name="autoArchive"
            value={settings.autoArchive}
            onChange={handleChange}
            min="30"
            max="730"
          />
        </div>

        <div className="form-group">
          <label>Allowed File Types</label>
          <div className="file-types">
            {settings.allowedFileTypes.map((type, index) => (
              <span key={index} className="file-type-tag">
                {type.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button 
            onClick={handleSave} 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;