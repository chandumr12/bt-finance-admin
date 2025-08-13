// src/components/Navbar.js
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import './navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (e) {
      console.error(e);
      alert('Failed to logout, please try again.');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand" onClick={() => navigate('/dashboard')}>
          <span className="navbar__logo">BT</span>
          <span className="navbar__title">Finance Admin</span>
        </div>

        <nav className="navbar__links">
          <NavLink to="/dashboard" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Dashboard</NavLink>
          <NavLink to="/treks" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Treks</NavLink>
          <NavLink to="/batches" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Batches</NavLink>
          <NavLink to="/leads" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Leads</NavLink>
          <NavLink to="/reports" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Reports</NavLink>
          <NavLink to="/expenses" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Expenses</NavLink>
          <NavLink to="/team" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Manage Team</NavLink>
          <NavLink to="/payroll" className={({isActive}) => 'navlink' + (isActive ? ' is-active' : '')}>Manage Payroll</NavLink>

        </nav>

        <div className="navbar__actions">
          <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
        </div>

        <button
          className="navbar__burger"
          aria-label="Toggle menu"
          onClick={() => setOpen(v => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="navbar__mobile">
          <NavLink onClick={() => setOpen(false)} to="/dashboard" className={({isActive}) => 'mnavlink' + (isActive ? ' is-active' : '')}>Dashboard</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/treks" className={({isActive}) => 'mnavlink' + (isActive ? ' is-active' : '')}>Treks</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/batches" className={({isActive}) => 'mnavlink' + (isActive ? ' is-active' : '')}>Batches</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/leads" className={({isActive}) => 'mnavlink' + (isActive ? ' is-active' : '')}>Leads</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/reports" className={({isActive}) => 'mnavlink' + (isActive ? ' is-active' : '')}>Reports</NavLink>

          <div className="navbar__mobileActions">
            <button className="btn btn--danger" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
