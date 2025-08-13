// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Treks from './pages/Treks';
import Batches from './pages/Batches';
import Leads from './pages/Leads';
import Reports from './pages/Reports';
import Expenses from './pages/Expenses';
import Team from './pages/Team';
import Payroll from './pages/Payroll';

import PrivateRoute from './components/PrivateRoute';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './firebase';

// NEW: Navbar
import Navbar from './components/Navbar';

function App() {
  const [user, loading] = useAuthState(auth);

  if (loading) return <p>Loading...</p>;

  return (
    <Router>
      {/* Show navbar only for authenticated users */}
      {user && <Navbar />}

      <Routes>
        {/* Public */}
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />}
        />

        {/* Private */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/batches"
          element={
            <PrivateRoute>
              <Batches />
            </PrivateRoute>
          }
        />

        <Route
          path="/treks"
          element={
            <PrivateRoute>
              <Treks />
            </PrivateRoute>
          }
        />

        <Route
          path="/leads"
          element={
            <PrivateRoute>
              <Leads />
            </PrivateRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <Reports />
            </PrivateRoute>
          }
        />
        <Route
  path="/team"
  element={
    <PrivateRoute>
      <Team />
    </PrivateRoute>
  }
/>

<Route
  path="/payroll"
  element={
    <PrivateRoute>
      <Payroll />
    </PrivateRoute>
  }
/>

<Route path="/expenses" element={<PrivateRoute><Expenses /></PrivateRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
