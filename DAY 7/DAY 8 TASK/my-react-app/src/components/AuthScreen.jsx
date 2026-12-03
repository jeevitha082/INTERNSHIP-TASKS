import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, Fingerprint, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'

export default function AuthScreen({ onLogin, onRegister }) {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const isRegister = mode === 'register'

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setBusy(true)
    try {
      if (isRegister) {
        await onRegister({ name: form.name, email: form.email, password: form.password })
        setMode('login')
        setForm({ name: '', email: form.email, password: '' })
        setMessage('Your account is ready. Sign in to continue.')
      } else {
        await onLogin({ email: form.email, password: form.password })
      }
    } catch (submissionError) {
      setError(submissionError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-layout">
      <section className="welcome-panel">
        <div className="brand-lockup">
          <span className="brand-mark"><Fingerprint size={22} strokeWidth={2.2} /></span>
          <span>northstar<span className="brand-period">.</span></span>
        </div>
        <div className="welcome-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> PRIVATE BY DESIGN</span>
          <h1>Your work,<br />in good hands.</h1>
          <p>A calmer, more considered space for the things that matter. Secure from the very first click.</p>
        </div>
        <div className="security-note">
          <span className="security-icon"><ShieldCheck size={18} /></span>
          <div><strong>Security that stays out of your way</strong><span>Encrypted sessions. Thoughtful by default.</span></div>
        </div>
        <span className="panel-orb panel-orb-one" />
        <span className="panel-orb panel-orb-two" />
        <span className="panel-grid" />
      </section>

      <section className="form-panel">
        <div className="form-panel-inner">
          <div className="mobile-brand brand-lockup">
            <span className="brand-mark"><Fingerprint size={22} strokeWidth={2.2} /></span>
            <span>northstar<span className="brand-period">.</span></span>
          </div>
          <div className="form-heading">
            <div className="form-icon"><LockKeyhole size={21} /></div>
            <p className="form-kicker">{isRegister ? 'A GOOD PLACE TO BEGIN' : 'WELCOME BACK'}</p>
            <h2>{isRegister ? 'Create your account' : 'Sign in to Northstar'}</h2>
            <p className="form-description">{isRegister ? 'A few details and you’re all set.' : 'Your space is right where you left it.'}</p>
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Account action">
            <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); setMessage('') }}>Sign in</button>
            <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError(''); setMessage('') }}>Create account</button>
          </div>

          {message && <div className="notice success-notice" role="status">{message}</div>}
          {error && <div className="notice error-notice" role="alert">{error}</div>}

          <form className="auth-form" onSubmit={submit}>
            {isRegister && (
              <label className="field">
                <span>Your name</span>
                <span className="input-wrap"><UserRound size={17} /><input name="name" autoComplete="name" placeholder="Alex Morgan" value={form.name} onChange={update} required minLength={2} maxLength={80} /></span>
              </label>
            )}
            <label className="field">
              <span>Email address</span>
              <span className="input-wrap"><Mail size={17} /><input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update} required /></span>
            </label>
            <label className="field">
              <span>Password</span>
              <span className="input-wrap"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} name="password" autoComplete={isRegister ? 'new-password' : 'current-password'} placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'} value={form.password} onChange={update} required minLength={isRegister ? 8 : undefined} maxLength={72} /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>
            </label>
            <button className="submit-button" type="submit" disabled={busy}>
              <span>{busy ? 'One moment…' : isRegister ? 'Create account' : 'Sign in securely'}</span>
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="form-footnote"><span className="footnote-line" /><span><ShieldCheck size={14} /> Your password is never stored in plain text</span><span className="footnote-line" /></div>
          <p className="legal-copy">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </div>
        <div className="form-bottom"><span>© 2026 Northstar</span><span>Made for peace of mind <span className="heart">✳</span></span></div>
      </section>
    </main>
  )
}
