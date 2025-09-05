import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show navigation on login page or unauthorized page
  if (location.pathname === '/login' || location.pathname === '/unauthorized') {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Safe access to user role with optional chaining
  const userRole = user?.role?.userRole;

  if (!user || !userRole) return null;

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
        
        {userRole === 'RDD' && (
          <Link 
            to="/rdd" 
            className={`nav-link ${location.pathname === '/rdd' ? 'active' : ''}`}
          >
            RDD View
          </Link>
        )}
        
        {userRole === 'CM' && (
          <Link 
            to="/cm" 
            className={`nav-link ${location.pathname === '/cm' ? 'active' : ''}`}
          >
            CM View
          </Link>
        )}
        
        {userRole === 'Proponent' && (
          <Link 
            to="/proponent" 
            className={`nav-link ${location.pathname === '/proponent' ? 'active' : ''}`}
          >
            My Proposals
          </Link>
        )}
        
        {userRole === 'OP' && (
          <Link 
            to="/op" 
            className={`nav-link ${location.pathname === '/op' ? 'active' : ''}`}
          >
            OP View
          </Link>
        )}
        
        {userRole === 'USUORU' && (
          <Link 
            to="/usuoru" 
            className={`nav-link ${location.pathname === '/usuoru' ? 'active' : ''}`}
          >
            USUORU View
          </Link>
        )}
        
        {userRole === 'Admin' && (
          <Link 
            to="/admin" 
            className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
          >
            Admin
          </Link>
        )}
        
        {userRole === 'Reviewer' && (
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
            <span className="user-role">({userRole})</span>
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