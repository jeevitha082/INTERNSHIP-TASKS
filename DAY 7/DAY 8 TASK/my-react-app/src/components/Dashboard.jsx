import { useEffect, useState } from 'react'
import { ArrowUpRight, BadgeCheck, Fingerprint, LogOut, Shield, ShieldCheck, Users, UserRound } from 'lucide-react'
import { authApi } from '../services/auth'

export default function Dashboard({ user, onLogout }) {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(user.role === 'admin')

  useEffect(() => {
    if (user.role !== 'admin') return
    authApi.users()
      .then((data) => setUsers(data.users))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [user.role])

  return (
    <main className="dashboard">
      <aside className="dashboard-sidebar">
        <a className="brand-lockup dashboard-brand" href="#home">
          <span className="brand-mark"><Fingerprint size={21} /></span>
          <span>northstar<span className="brand-period">.</span></span>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <div className="sidebar-link selected"><span><UserRound size={17} /></span> Overview</div>
        {user.role === 'admin' && <div className="sidebar-link"><span><Users size={17} /></span> Members <span className="member-count">{users.length}</span></div>}
        <div className="sidebar-bottom">
          <div className="sidebar-secure"><ShieldCheck size={16} /><span>Protected session</span><span className="online-dot" /></div>
          <button className="signout-button" onClick={onLogout}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <span className="breadcrumb">Workspace <span>/</span> Overview</span>
          <div className="header-account"><span className="header-avatar">{user.name.slice(0, 1).toUpperCase()}</span><span>{user.name}</span></div>
        </header>
        <div className="dashboard-content">
          <span className="eyebrow dashboard-eyebrow"><span className="eyebrow-dot" /> YOUR PRIVATE WORKSPACE</span>
          <h1>Good to have you here, {user.name.split(' ')[0]}.</h1>
          <p className="dashboard-intro">Your account is ready and your session is protected. Take a look around.</p>

          <div className="welcome-card">
            <div className="welcome-card-text">
              <span className="welcome-card-kicker"><BadgeCheck size={15} /> ACCOUNT SECURED</span>
              <h2>You’re all set.</h2>
              <p>Your sign-in is protected with a secure, HttpOnly session. You can close this tab and your credentials stay safe.</p>
            </div>
            <div className="welcome-card-art"><span className="art-ring ring-one" /><span className="art-ring ring-two" /><span className="art-shield"><ShieldCheck size={34} /></span></div>
          </div>

          <div className="section-heading"><div><h2>Your account</h2><p>Personal details and access</p></div><span className="account-status"><span className="online-dot" /> ACTIVE</span></div>
          <div className="account-grid">
            <article className="account-card"><span className="card-icon"><UserRound size={18} /></span><span className="card-label">FULL NAME</span><strong>{user.name}</strong><span className="card-subtitle">Account holder</span></article>
            <article className="account-card"><span className="card-icon"><Fingerprint size={18} /></span><span className="card-label">EMAIL ADDRESS</span><strong className="email-value">{user.email}</strong><span className="card-subtitle">Verified sign-in</span></article>
            <article className="account-card"><span className="card-icon"><Shield size={18} /></span><span className="card-label">ACCESS LEVEL</span><strong className="role-value">{user.role === 'admin' ? 'Administrator' : 'Member'}</strong><span className="card-subtitle">Role-based permissions</span></article>
          </div>

          {user.role === 'admin' && (
            <section className="members-section">
              <div className="section-heading"><div><h2>Workspace members</h2><p>Admin-only view of registered accounts</p></div><span className="members-count"><Users size={15} /> {users.length} members</span></div>
              {error && <div className="notice error-notice">{error}</div>}
              {loading ? <p className="members-empty">Loading members…</p> : (
                <div className="members-list">
                  {users.map((member) => <div className="member-row" key={member.id}><span className="member-avatar">{member.name.slice(0, 1).toUpperCase()}</span><span className="member-name">{member.name}<small>{member.email}</small></span><span className={`member-role ${member.role}`}>{member.role}</span><ArrowUpRight size={15} className="member-arrow" /></div>)}
                </div>
              )}
            </section>
          )}
        </div>
        <footer className="dashboard-footer"><span>© 2026 Northstar</span><span><ShieldCheck size={14} /> Your account is protected</span></footer>
      </section>
    </main>
  )
}
