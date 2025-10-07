import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { validateForm, validators } from '../utils/validators';
import { getHostelBlockInfo, formatDate } from '../utils/helpers';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile, changePassword, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    room: user?.room || ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const hostelInfo = getHostelBlockInfo(user?.hostel_block);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    const validationRules = {
      name: [
        { validator: validators.isRequired, message: 'Name is required' },
        { validator: validators.isValidName, message: 'Invalid name format' }
      ],
      phone: [
        { validator: validators.isRequired, message: 'Phone number is required' },
        { validator: validators.isValidPhone, message: 'Invalid phone number format' }
      ],
      room: [
        { validator: validators.isRequired, message: 'Room number is required' },
        { validator: validators.isValidRoom, message: 'Invalid room format (e.g., A-101)' }
      ]
    };

    const validation = validateForm(profileData, validationRules);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSaving(true);
    try {
      await updateProfile(profileData);
      setErrors({});
    } catch (error) {
      console.error('Profile update error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    const validationRules = {
      currentPassword: [
        { validator: validators.isRequired, message: 'Current password is required' }
      ],
      newPassword: [
        { validator: validators.isRequired, message: 'New password is required' },
        { validator: validators.isValidPassword, message: 'Password must be at least 8 characters with uppercase, lowercase, and number' }
      ],
      confirmPassword: [
        { validator: validators.isRequired, message: 'Please confirm your password' },
        { validator: (value) => value === passwordData.newPassword, message: 'Passwords do not match' }
      ]
    };

    const validation = validateForm(passwordData, validationRules);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSaving(true);
    try {
      await changePassword(passwordData.currentPassword, passwordData.newPassword);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Password change error:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading profile..." />;
  }

  return (
    <div className="profile-page">
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">
            Manage your account settings and preferences
          </p>
        </div>
      </div>

      <div className="container">
        <div className="profile-content">
          <div className="profile-sidebar">
            <div className="profile-card">
              <div className="profile-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h3>{user?.name}</h3>
                <p>{user?.email}</p>
                <div className="hostel-info">
                  <span 
                    className="hostel-badge"
                    style={{ backgroundColor: hostelInfo.color + '20', color: hostelInfo.color }}
                  >
                    {hostelInfo.name} - Room {user?.room}
                  </span>
                </div>
                <div className="member-since">
                  Member since {formatDate(user?.created_at)}
                </div>
              </div>
            </div>

            {user?.stats && (
              <div className="profile-stats">
                <h4>Account Stats</h4>
                <div className="stat-item">
                  <span className="stat-label">Total Orders</span>
                  <span className="stat-value">{user.stats.total_orders}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Total Spent</span>
                  <span className="stat-value">₹{user.stats.total_spent}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Completed Orders</span>
                  <span className="stat-value">{user.stats.completed_orders}</span>
                </div>
              </div>
            )}
          </div>

          <div className="profile-main">
            <div className="profile-tabs">
              <button
                className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                Profile Information
              </button>
              <button
                className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
                onClick={() => setActiveTab('password')}
              >
                Change Password
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'profile' && (
                <div className="profile-form-section">
                  <h3>Update Profile Information</h3>
                  <form onSubmit={handleProfileSubmit}>
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className={`form-control ${errors.name ? 'error' : ''}`}
                        value={profileData.name}
                        onChange={handleProfileChange}
                        disabled={saving}
                      />
                      {errors.name && (
                        <div className="error-message">{errors.name}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        value={user?.email}
                        className="form-control"
                        disabled
                      />
                      <div className="form-help">Email cannot be changed</div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        className={`form-control ${errors.phone ? 'error' : ''}`}
                        value={profileData.phone}
                        onChange={handleProfileChange}
                        disabled={saving}
                      />
                      {errors.phone && (
                        <div className="error-message">{errors.phone}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Room Number</label>
                      <input
                        type="text"
                        name="room"
                        className={`form-control ${errors.room ? 'error' : ''}`}
                        value={profileData.room}
                        onChange={handleProfileChange}
                        disabled={saving}
                      />
                      {errors.room && (
                        <div className="error-message">{errors.room}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Hostel Block</label>
                      <input
                        type="text"
                        value={hostelInfo.name}
                        className="form-control"
                        disabled
                      />
                      <div className="form-help">Hostel block cannot be changed</div>
                    </div>

                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={saving}
                    >
                      {saving ? 'Updating...' : 'Update Profile'}
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'password' && (
                <div className="password-form-section">
                  <h3>Change Password</h3>
                  <form onSubmit={handlePasswordSubmit}>
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <input
                        type="password"
                        name="currentPassword"
                        className={`form-control ${errors.currentPassword ? 'error' : ''}`}
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        disabled={saving}
                      />
                      {errors.currentPassword && (
                        <div className="error-message">{errors.currentPassword}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <input
                        type="password"
                        name="newPassword"
                        className={`form-control ${errors.newPassword ? 'error' : ''}`}
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        disabled={saving}
                      />
                      {errors.newPassword && (
                        <div className="error-message">{errors.newPassword}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Confirm New Password</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        disabled={saving}
                      />
                      {errors.confirmPassword && (
                        <div className="error-message">{errors.confirmPassword}</div>
                      )}
                    </div>

                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={saving}
                    >
                      {saving ? 'Changing...' : 'Change Password'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
