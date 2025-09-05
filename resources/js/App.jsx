import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/Common/ProtectedRoute';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import Unauthorized from './components/Common/Unauthorized';
import Navigation from './components/Common/Navigation';
import LoadingSpinner from './components/Common/LoadingSpinner';
import './App.css';

// Lazy load views to prevent loading issues
const RDDView = lazy(() => import('./views/RDDView'));
const CMView = lazy(() => import('./views/CMView'));
const ProponentView = lazy(() => import('./views/ProponentView'));
const OPView = lazy(() => import('./views/OPView'));
const OSUURUView = lazy(() => import('./views/OSUURUView'));
const AdminView = lazy(() => import('./views/AdminView'));
const ReviewerView = lazy(() => import('./views/ReviewerView'));

// Import the additional pages you mentioned
const Statistics = lazy(() => import('./pages/Statistics'));
const ReviewProposal = lazy(() => import('./pages/ReviewProposal'));
const ProgressReport = lazy(() => import('./pages/ProgressReport'));
const SubmitReport = lazy(() => import('./pages/SubmitReport'));
const Resources = lazy(() => import('./pages/Resources'));
const Account = lazy(() => import('./pages/Account'));
const ProposalDetail = lazy(() => import('./pages/ProposalDetail'));
const NotificationsPage = lazy(() => import('./pages/Notifications'));
const MessagesPage = lazy(() => import('./pages/Messages'));

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<Unauthorized />} />
              
              {/* Dashboard Route */}
              <Route path="/" element={
                <ProtectedRouteWrapper>
                  <Dashboard />
                </ProtectedRouteWrapper>
              } />
              
              {/* Protected Routes with specific roles */}
              <Route path="/rdd" element={
                <ProtectedRouteWrapper allowedRoles={['RDD']}>
                  <RDDView />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/cm" element={
                <ProtectedRouteWrapper allowedRoles={['CM']}>
                  <CMView />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/proponent" element={
                <ProtectedRouteWrapper allowedRoles={['Proponent']}>
                  <ProponentView />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/op" element={
                <ProtectedRouteWrapper allowedRoles={['OP']}>
                  <OPView />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/OSUURU" element={
                <ProtectedRouteWrapper allowedRoles={['OSUURU']}>
                  <OSUURUView />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/admin" element={
                <ProtectedRouteWrapper allowedRoles={['Admin']}>
                  <AdminView />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/reviewer" element={
                <ProtectedRouteWrapper allowedRoles={['Reviewer']}>
                  <ReviewerView />
                </ProtectedRouteWrapper>
              } />

              {/* Additional pages from your system */}
              <Route path="/statistics" element={
                <ProtectedRouteWrapper>
                  <Statistics />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/review-proposal" element={
                <ProtectedRouteWrapper>
                  <ReviewProposal />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/progress-report" element={
                <ProtectedRouteWrapper>
                  <ProgressReport />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/submit-report" element={
                <ProtectedRouteWrapper>
                  <SubmitReport />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/resources" element={
                <ProtectedRouteWrapper>
                  <Resources />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/account" element={
                <ProtectedRouteWrapper>
                  <Account />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/proposal/:id" element={
                <ProtectedRouteWrapper>
                  <ProposalDetail />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/notifications" element={
                <ProtectedRouteWrapper>
                  <NotificationsPage />
                </ProtectedRouteWrapper>
              } />
              
              <Route path="/messages" element={
                <ProtectedRouteWrapper>
                  <MessagesPage />
                </ProtectedRouteWrapper>
              } />
              
              {/* Catch-all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );
}

// Wrapper component for protected routes with navigation
const ProtectedRouteWrapper = ({ children, allowedRoles = [] }) => {
  return (
    <>
      <Navigation />
      {allowedRoles.length > 0 ? (
        <ProtectedRoute allowedRoles={allowedRoles}>
          {children}
        </ProtectedRoute>
      ) : (
        children
      )}
    </>
  );
};

export default App;