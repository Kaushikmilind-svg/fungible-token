import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { getTokenInfo } from './services/api';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [tokenInfo, setTokenInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTokenInfo = async () => {
      try {
        const response = await getTokenInfo();
        if (response.success) {
          setTokenInfo(response.data);
        }
      } catch (error) {
        console.error('Error fetching token info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTokenInfo();
  }, []);

  const handleLogin = (userId) => {
    setCurrentUser(userId);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading">
          <h2>🔄 Loading Token System...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🪙 {tokenInfo?.name || 'Fungible Token'} ({tokenInfo?.symbol || 'FT'})</h1>
        <p>Decentralized Token Management System</p>
      </header>

      <main className="App-main">
        {!currentUser ? (
          <Login onLogin={handleLogin} tokenInfo={tokenInfo} />
        ) : (
          <Dashboard 
            currentUser={currentUser} 
            tokenInfo={tokenInfo} 
            onLogout={handleLogout}
            onTokenInfoUpdate={setTokenInfo}
          />
        )}
      </main>

      <footer className="App-footer">
        <p>Built with Rust 🦀 + React ⚛️</p>
      </footer>
    </div>
  );
}

export default App;