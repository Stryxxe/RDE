import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import RDDView from './views/RDDView';
import CMView from './views/CMView';
import ProponentView from './views/ProponentView';
import OPView from './views/OPView';
import USUORUView from './views/USUORUView';
import AdminView from './views/AdminView';
import ReviewerView from './views/ReviewerView';
import Unauthorized from './components/common/Unauthorized';
import Navigation from './components/common/Navigation';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Switch>
            <Route path="/login" component={Login} />
            <Route path="/unauthorized" component={Unauthorized} />
            <ProtectedRouteWrapper path="/rdd" component={RDDView} allowedRoles={['RDD']} />
            <ProtectedRouteWrapper path="/cm" component={CMView} allowedRoles={['CM']} />
            <ProtectedRouteWrapper path="/proponent" component={ProponentView} allowedRoles={['Proponent']} />
            <ProtectedRouteWrapper path="/op" component={OPView} allowedRoles={['OP']} />
            <ProtectedRouteWrapper path="/usuoru" component={USUORUView} allowedRoles={['USUORU']} />
            <ProtectedRouteWrapper path="/admin" component={AdminView} allowedRoles={['Admin']} />
            <ProtectedRouteWrapper path="/reviewer" component={ReviewerView} allowedRoles={['Reviewer']} />
            <Route path="/" component={DashboardWrapper} />
          </Switch>
        </div>
      </Router>
    </AuthProvider>
  );
}

// Wrapper component to conditionally show navigation
const DashboardWrapper = () => {
  return (
    <>
      <Navigation />
      <Dashboard />
    </>
  );
};

// Wrapper component for protected routes with navigation
const ProtectedRouteWrapper = ({ component: Component, allowedRoles, ...rest }) => {
  return (
    <>
      <Navigation />
      <ProtectedRoute 
        component={Component} 
        allowedRoles={allowedRoles} 
        {...rest} 
      />
    </>
  );
};

export default App;