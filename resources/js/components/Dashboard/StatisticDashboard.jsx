import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const StatisticsDashboard = () => {
  const [stats, setStats] = useState({});
  const [timeRange, setTimeRange] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, [timeRange]);

  const fetchStats = async () => {
    try {
      const response = await api.get(`/dashboard/stats?range=${timeRange}`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading statistics...</div>;

  return (
    <div className="statistics-dashboard">
      <div className="dashboard-header">
        <h2>System Statistics</h2>
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          className="time-range-selector"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      <div className="stats-grid">
        <div className="stat-card large">
          <h3>Proposals Overview</h3>
          <div className="stat-numbers">
            <div className="stat-item">
              <span className="stat-value">{stats.totalProposals || 0}</span>
              <span className="stat-label">Total Proposals</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.approvedProposals || 0}</span>
              <span className="stat-label">Approved</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.pendingProposals || 0}</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>User Activity</h3>
          <div className="stat-numbers">
            <div className="stat-item">
              <span className="stat-value">{stats.activeUsers || 0}</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.newUsers || 0}</span>
              <span className="stat-label">New This {timeRange}</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>Review Performance</h3>
          <div className="stat-numbers">
            <div className="stat-item">
              <span className="stat-value">{stats.avgReviewTime || 0}</span>
              <span className="stat-label">Avg. Review Time (days)</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.reviewCompletion || 0}%</span>
              <span className="stat-label">Completion Rate</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>System Health</h3>
          <div className="stat-numbers">
            <div className="stat-item">
              <span className="stat-value">{stats.uptime || 99.9}%</span>
              <span className="stat-label">Uptime</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.storageUsage || 0}%</span>
              <span className="stat-label">Storage Used</span>
            </div>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <h3>Proposal Status Distribution</h3>
        <div className="chart-container">
          {/* This would be a chart component - placeholder for now */}
          <div className="chart-placeholder">
            <p>Chart visualization would appear here</p>
            <div className="chart-legend">
              <span className="legend-item draft">Draft: {stats.statusCounts?.draft || 0}</span>
              <span className="legend-item submitted">Submitted: {stats.statusCounts?.submitted || 0}</span>
              <span className="legend-item review">Under Review: {stats.statusCounts?.under_review || 0}</span>
              <span className="legend-item approved">Approved: {stats.statusCounts?.approved || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsDashboard;