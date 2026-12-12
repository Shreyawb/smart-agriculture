import React, { useState, useEffect } from 'react';
import './Settings.css';

const Settings = () => {
  // User Profile State
  const [profile, setProfile] = useState({
    fullName: 'SmartAgro Admin',
    email: 'admin@smartagro.com',
    phone: '+880 1700-000000',
    location: 'Sylhet, Bangladesh'
  });

  // Security / Password State
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Status Alert Messages
  const [profileMsg, setProfileMsg] = useState('');
  const [securityMsg, setSecurityMsg] = useState({ text: '', type: '' });

  // Load saved profile from localStorage on page load
  useEffect(() => {
    const savedProfile = localStorage.getItem('smartagro_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  // Handle Profile Input Change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  // Save User Profile
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('smartagro_profile', JSON.stringify(profile));
    setProfileMsg('Profile updated successfully!');
    setTimeout(() => setProfileMsg(''), 3000);
  };

  // Handle Password Input Change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  // Update Account Password
  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 6) {
      setSecurityMsg({
        text: 'New password must be at least 6 characters long.',
        type: 'error'
      });
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setSecurityMsg({
        text: 'New password and confirm password do not match.',
        type: 'error'
      });
      return;
    }

    setSecurityMsg({
      text: 'Password updated successfully!',
      type: 'success'
    });
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setSecurityMsg({ text: '', type: '' }), 3000);
  };

  return (
    <div className="settings-container">
      {/* Green Header Banner */}
      <div className="settings-banner">
        <h1>Settings</h1>
        <p>Manage your user profile details and account security preferences.</p>
      </div>

      <div className="settings-grid">
        {/* Left Card: User Profile */}
        <form onSubmit={handleProfileSubmit} className="settings-card">
          <div className="card-header">
            <h2>User Profile</h2>
            <p>Update your personal and farm contact information.</p>
          </div>

          {profileMsg && (
            <div className="status-msg status-success">{profileMsg}</div>
          )}

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={profile.fullName}
              onChange={handleProfileChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleProfileChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Farm Location</label>
            <input
              type="text"
              name="location"
              value={profile.location}
              onChange={handleProfileChange}
              className="form-control"
              required
            />
          </div>

          <button type="submit" className="save-btn">
            Save Profile
          </button>
        </form>

        {/* Right Card: Security & Account */}
        <form onSubmit={handlePasswordSubmit} className="settings-card">
          <div className="card-header">
            <h2>Security & Account</h2>
            <p>Change your password to keep your account secure.</p>
          </div>

          {securityMsg.text && (
            <div
              className={`status-msg ${
                securityMsg.type === 'success' ? 'status-success' : 'status-error'
              }`}
            >
              {securityMsg.text}
            </div>
          )}

          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={passwords.currentPassword}
              onChange={handlePasswordChange}
              placeholder="Enter current password"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              placeholder="Enter new password (min 6 chars)"
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              placeholder="Re-enter new password"
              className="form-control"
              required
            />
          </div>

          <button type="submit" className="save-btn">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;