import React, { useState } from 'react';
import { registerUser } from '../services/api';

const Login = ({ onLogin, tokenInfo }) => {
  const [userId, setUserId] = useState('');

  const [creating, setCreating] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userId.trim()) {
      onLogin(userId.trim());
    }
  };

  const loginAsAdmin = () => {
    onLogin('admin');
  };

  const createNewUser = async () => {
    try {
      setCreating(true);
      const res = await registerUser();
      if (res?.success && res?.data?.id) {
        onLogin(res.data.id);
        alert(`Your new user ID is: ${res.data.id}\nKeep it safe to log in again.`);
      }
    } catch (err) {
      alert(`Failed to create user: ${err?.message || 'Unknown error'}`);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="card">
      <h2>🔐 Login to Token Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{tokenInfo?.name || 'EduCoin'}</h3>
          <p>Token Name</p>
        </div>
        <div className="stat-card">
          <h3>{tokenInfo?.symbol || 'EDU'}</h3>
          <p>Symbol</p>
        </div>
        <div className="stat-card">
          <h3>{tokenInfo?.total_supply?.toLocaleString() || '0'}</h3>
          <p>Total Supply</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="userId">Enter Your User ID:</label>
          <input
            type="text"
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="e.g., user1, alice, bob"
            required
          />
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <button type="submit" className="btn btn-primary">
            🚀 Login
          </button>
          <button type="button" className="btn btn-success" onClick={loginAsAdmin}>
            👑 Login as Admin
          </button>
          <button type="button" className="btn" onClick={createNewUser} disabled={creating} style={{ marginLeft: '0.5rem' }}>
            {creating ? '🔄 Creating…' : '🆕 Create New User'}
          </button>
        </div>
      </form>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
        <h4>💡 Quick Start:</h4>
        <ul style={{ textAlign: 'left' }}>
          <li><strong>Admin Login:</strong> Use "admin" to access minting features</li>
          <li><strong>Regular User:</strong> Enter any user ID (e.g., "user1", "alice", "bob")</li>
          <li><strong>New Users:</strong> Click "Create New User" to get a unique ID and initial tokens</li>
        </ul>
      </div>
    </div>
  );
};

export default Login;
