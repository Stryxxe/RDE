import React from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navigation = () => {
  const { user, logout } = useAuth();
  const history = useHistory();
  const location = useLocation();

  // Don't show navigation on login page or unauthorized page
  if (location.pathname === '/login' || location.pathname === '/unauthorized') {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    history.push('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>Research Management System</h2>
      </div>
      
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Dashboard
        </Link>
        
        {user.role.userRole === 'RDD' && (
          <Link 
            to="/rdd" 
            className={`nav-link ${location.pathname === '/rdd' ? 'active' : ''}`}
          >
            RDD View
          </Link>
        )}
        
        {user.role.userRole === 'CM' && (
          <Link 
            to="/cm" 
            className={`nav-link ${location.pathname === '/cm' ? 'active' : ''}`}
          >
            CM View
          </Link>
        )}
        
        {user.role.userRole === 'Proponent' && (
          <Link 
            to="/proponent" 
            className={`nav-link ${location.pathname === '/proponent' ? 'active' : ''}`}
          >
            My Proposals
          </Link>
        )}
        
        {user.role.userRole === 'OP' && (
          <Link 
            to="/op" 
            className={`nav-link ${location.pathname === '/op' ? 'active' : ''}`}
          >
            OP View
          </Link>
        )}
        
        {user.role.userRole === 'USUORU' && (
          <Link 
            to="/usuoru" 
            className={`nav-link ${location.pathname === '/usuoru' ? 'active' : ''}`}
          >
            USUORU View
          </Link>
        )}
        
        {user.role.userRole === 'Admin' && (
          <Link 
            to="/admin" 
            className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
          >
            Admin
          </Link>
        )}
        
        {user.role.userRole === 'Reviewer' && (
          <Link 
            to="/reviewer" 
            className={`nav-link ${location.pathname === '/reviewer' ? 'active' : ''}`}
          >
            Reviews
          </Link>
        )}
        
        <div className="user-section">
          <span className="user-info">
            {user.firstName} {user.lastName} 
            <span className="user-role">({user.role.userRole})</span>
          </span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;