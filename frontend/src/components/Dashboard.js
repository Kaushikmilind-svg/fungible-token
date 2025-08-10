import React, { useState, useEffect } from 'react';
import {
  getBalance,
  getTotalSupply,
  transferTokens,
  mintTokens,
  burnTokens,
  getAllUsers,
  searchUsers,
  getTransactionHistory,
  getUserStats,
  getUserById,
} from '../services/api';

const Dashboard = ({ currentUser, tokenInfo, onLogout, onTokenInfoUpdate }) => {
  // ──────────────────────────── state ────────────────────────────
  const [userBalance, setUserBalance] = useState(0);
  const [totalSupply, setTotalSupply] = useState(0);
  const [allUsers, setAllUsers] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // forms
  const [transferTo, setTransferTo] = useState('');
  const [transferAmt, setTransferAmt] = useState('');
  const [transferMemo, setTransferMemo] = useState('');
  const [mintTo, setMintTo] = useState('');
  const [mintAmt, setMintAmt] = useState('');
  const [mintReason, setMintReason] = useState('');
  const [burnAmt, setBurnAmt] = useState('');
  const [burnReason, setBurnReason] = useState('');
  const [checkId, setCheckId] = useState('');
  const [checkedUser, setCheckedUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const isAdmin = currentUser === tokenInfo?.creator_id;

  // ─────────────────────────── lifecycle ─────────────────────────
  useEffect(() => {
    refreshData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  // ─────────────────────────── helpers ───────────────────────────
  const showMsg = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 5000);
  };

  const refreshData = async () => {
    setLoading(true);
    try {
      const [bal, sup, list, stats, txs] = await Promise.all([
        getBalance(currentUser),
        getTotalSupply(),
        getAllUsers(),
        getUserStats(),
        getTransactionHistory()
      ]);
      
      if (bal.success) setUserBalance(bal.data.balance);
      if (sup.success) setTotalSupply(sup.data);
      if (list.success) setAllUsers(list.data);
      if (stats.success) setUserStats(stats.data);
      if (txs.success) setTransactions(txs.data);
    } catch (error) {
      showMsg('⚠️ Cannot connect to backend (port 8080)', 'error');
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────── handlers ──────────────────────────
  const onTransfer = async (e) => {
    e.preventDefault();
    if (!transferTo || !transferAmt) return;
    setLoading(true);
    try {
      const res = await transferTokens({
        from: currentUser,
        to: transferTo,
        amount: Number(transferAmt),
        memo: transferMemo || undefined,
      });
      res.success ? showMsg(`✅ ${res.message}`) : showMsg(`❌ ${res.message}`, 'error');
      setTransferTo(''); setTransferAmt(''); setTransferMemo('');
      refreshData();
    } catch (err) {
      showMsg(`❌ Transfer failed: ${err.message}`, 'error');
    } finally { setLoading(false); }
  };

  const onMint = async (e) => {
    e.preventDefault();
    if (!mintTo || !mintAmt) return;
    setLoading(true);
    try {
      const res = await mintTokens({
        caller_id: currentUser,
        to: mintTo,
        amount: Number(mintAmt),
        reason: mintReason || undefined,
      });
      res.success ? showMsg(`✅ ${res.message}`) : showMsg(`❌ ${res.message}`, 'error');
      setMintTo(''); setMintAmt(''); setMintReason('');
      refreshData();
    } catch (err) {
      showMsg(`❌ Mint failed: ${err.message}`, 'error');
    } finally { setLoading(false); }
  };

  const onBurn = async (e) => {
    e.preventDefault();
    if (!burnAmt) return;
    setLoading(true);
    try {
      const res = await burnTokens({
        caller_id: currentUser,
        amount: Number(burnAmt),
        reason: burnReason || undefined,
      });
      res.success ? showMsg(`✅ ${res.message}`) : showMsg(`❌ ${res.message}`, 'error');
      setBurnAmt(''); setBurnReason('');
      refreshData();
    } catch (err) {
      showMsg(`❌ Burn failed: ${err.message}`, 'error');
    } finally { setLoading(false); }
  };

  const onCheckBalance = async (e) => {
    e.preventDefault();
    if (!checkId) return;
    setLoading(true);
    try {
      const res = await getUserById(checkId);
      if (res.success) {
        setCheckedUser(res.data);
        showMsg(`Balance: ${res.data.balance} ${tokenInfo.symbol}`);
      }
    } catch (err) {
      showMsg(`❌ Error: ${err.message}`, 'error');
    } finally { setLoading(false); }
  };

  const onSearchUsers = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const res = await searchUsers({ query: searchQuery, limit: 20 });
      if (res.success) {
        setSearchResults(res.data);
        showMsg(`Found ${res.data.length} users`);
      }
    } catch (err) {
      showMsg(`❌ Search failed: ${err.message}`, 'error');
    } finally { setLoading(false); }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'Transfer': return '✨';
      case 'Mint': return '🌟';
      case 'Burn': return '💫';
      case 'InitialGrant': return '🎁';
      default: return '📝';
    }
  };

  const getTransactionTypeName = (type) => {
    switch (type) {
      case 'Transfer': return 'Star Sharing';
      case 'Mint': return 'Star Creation';
      case 'Burn': return 'Energy Release';
      case 'InitialGrant': return 'Welcome Gift';
      default: return type;
    }
  };

  // ─────────────────────────── render ────────────────────────────
  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="card dashboard-header">
        <div className="dashboard-header-content">
          <div>
            <h2>
              Welcome, <span className="username">{currentUser}</span> {isAdmin && <span className="admin-crown">👑</span>}
            </h2>
            <p className="dashboard-role">{isAdmin ? '🌟 Star Master Dashboard' : '✨ Star Guardian Dashboard'}</p>
          </div>
          <button className="btn btn-secondary logout-btn" onClick={onLogout}>🚪 Logout</button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs-container">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          🎮 Game Hub
        </button>
        <button 
          className={`tab ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          🏆 Achievements
        </button>
        <button 
          className={`tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Players
        </button>
        <button 
          className={`tab ${activeTab === 'operations' ? 'active' : ''}`}
          onClick={() => setActiveTab('operations')}
        >
          ⚔️ Actions
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{userBalance.toLocaleString()}</h3>
              <p>Your Coins</p>
            </div>
            <div className="stat-card">
              <h3>{totalSupply.toLocaleString()}</h3>
              <p>Total Coins in Game</p>
            </div>
            <div className="stat-card">
              <h3>{allUsers.length}</h3>
              <p>Total Players</p>
            </div>
            {userStats && (
              <>
                <div className="stat-card">
                  <h3>{userStats.active_users}</h3>
                  <p>Active Players</p>
                </div>
                <div className="stat-card">
                  <h3>{userStats.total_transactions}</h3>
                  <p>Total Actions</p>
                </div>
              </>
            )}
          </div>

          {/* Quick Actions */}
          <div className="card form-card">
            <h3>🔍 Player Lookup</h3>
            <form onSubmit={onCheckBalance}>
              <div className="form-group">
                <label>Player ID</label>
                <input
                  className="input"
                  value={checkId}
                  onChange={e => setCheckId(e.target.value)}
                  placeholder="Enter player ID"
                />
              </div>
              <button className="btn btn-primary" disabled={loading}>Check Player</button>
            </form>
            {checkedUser && (
              <div className="checked-user-info">
                <strong>{checkedUser.id}</strong>: {checkedUser.balance} {tokenInfo.symbol}
                {checkedUser.is_admin && <span className="admin-crown">👑</span>}
              </div>
            )}
          </div>
        </>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="card">
          <h3>🏆 Achievement History</h3>
          <div className="transaction-list">
            {transactions.length === 0 ? (
              <p>No achievements yet</p>
            ) : (
              transactions
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .slice(0, 50)
                .map(tx => (
                  <div key={tx.id} className="transaction-item">
                    <div className="transaction-icon">
                      {getTransactionIcon(tx.transaction_type)}
                    </div>
                    <div className="transaction-details">
                      <div className="transaction-type">{getTransactionTypeName(tx.transaction_type)}</div>
                      <div className="transaction-amount">
                        {tx.amount} {tokenInfo.symbol}
                      </div>
                      <div className="transaction-parties">
                        {tx.from && <span>From: {tx.from}</span>}
                        {tx.to && <span>To: {tx.to}</span>}
                      </div>
                      {tx.memo && <div className="transaction-memo">{tx.memo}</div>}
                      <div className="transaction-time">{formatDate(tx.timestamp)}</div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <>
          {/* User Search */}
          <div className="card form-card">
            <h3>🔍 Find Players</h3>
            <form onSubmit={onSearchUsers}>
              <div className="form-group">
                <label>Player Search</label>
                <input
                  className="input"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Enter player ID or partial match"
                />
              </div>
              <button className="btn btn-primary" disabled={loading}>Find Players</button>
            </form>
            
            {searchResults.length > 0 && (
              <div className="search-results">
                <h4>Search Results ({searchResults.length})</h4>
                <div className="user-list">
                  {searchResults.map(u => (
                    <div key={u.id} className="user-item">
                      <span className="user-id">
                        {u.id} {u.is_admin && <span className="admin-crown">👑</span>}
                      </span>
                      <span className="user-balance">
                        {u.balance.toLocaleString()} {tokenInfo.symbol}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* All Users */}
          <div className="card user-list-card">
            <h3>👥 All Players ({allUsers.length})</h3>
            <div className="user-list">
              {allUsers.length === 0 ? (
                <p>No players yet</p>
              ) : (
                allUsers
                  .sort((a, b) => b.balance - a.balance)
                  .map(u => (
                    <div key={u.id} className="user-item">
                      <span className="user-id">
                        {u.id} {u.is_admin && <span className="admin-crown">👑</span>}
                      </span>
                      <span className="user-balance">
                        {u.balance.toLocaleString()} {tokenInfo.symbol}
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>
        </>
      )}

      {/* Operations Tab */}
      {activeTab === 'operations' && (
        <>
          {/* Transfer */}
          <div className="card form-card">
            <h3>💰 Send Coins</h3>
            <form onSubmit={onTransfer}>
              <div className="form-group">
                <label>Player ID</label>
                <input
                  className="input"
                  value={transferTo}
                  onChange={e => setTransferTo(e.target.value)}
                  placeholder="Enter player ID"
                  required
                />
              </div>
              <div className="form-group">
                <label>Coin Amount</label>
                <input
                  className="input"
                  type="number"
                  value={transferAmt}
                  min="1"
                  onChange={e => setTransferAmt(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Message (Optional)</label>
                <input
                  className="input"
                  value={transferMemo}
                  onChange={e => setTransferMemo(e.target.value)}
                  placeholder="Why are you sending coins?"
                />
              </div>
              <button className="btn btn-primary" disabled={loading || userBalance === 0}>
                {loading ? '🔄 Sending…' : '💰 Send Coins'}
              </button>
            </form>
          </div>

          {/* Mint – Admin Only */}
          {isAdmin && (
            <div className="card form-card">
              <h3>🎁 Give Coins (Admin)</h3>
              <form onSubmit={onMint}>
                <div className="form-group">
                  <label>Player ID</label>
                  <input
                    className="input"
                    value={mintTo}
                    onChange={e => setMintTo(e.target.value)}
                    placeholder="Enter player ID"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Coin Amount</label>
                  <input
                    className="input"
                    type="number"
                    value={mintAmt}
                    min="1"
                    onChange={e => setMintAmt(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Reason (Optional)</label>
                  <input
                    className="input"
                    value={mintReason}
                    onChange={e => setMintReason(e.target.value)}
                    placeholder="Why are you giving coins?"
                  />
                </div>
                <button className="btn btn-success" disabled={loading}>
                  {loading ? '🔄 Giving…' : '🎁 Give Coins'}
                </button>
              </form>
            </div>
          )}

          {/* Burn – Admin Only */}
          {isAdmin && (
            <div className="card form-card">
              <h3>🔥 Remove Coins (Admin)</h3>
              <form onSubmit={onBurn}>
                <div className="form-group">
                  <label>Coins to Remove</label>
                  <input
                    className="input"
                    type="number"
                    value={burnAmt}
                    min="1"
                    max={userBalance}
                    onChange={e => setBurnAmt(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Reason (Optional)</label>
                  <input
                    className="input"
                    value={burnReason}
                    onChange={e => setBurnReason(e.target.value)}
                    placeholder="Why are you removing coins?"
                  />
                </div>
                <button className="btn btn-danger" disabled={loading || userBalance === 0}>
                  {loading ? '🔄 Removing…' : '🔥 Remove Coins'}
                </button>
              </form>
            </div>
          )}
        </>
      )}

      {/* Refresh Button */}
      <div className="refresh-section">
        <button className="btn btn-secondary" onClick={refreshData} disabled={loading}>
          🔄 Refresh Game Data
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
