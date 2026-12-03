import { ArrowRight, CheckCircle2, ListTodo } from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <section className="home-page">
      <div className="welcome-banner">
        <div className="welcome-copy">
          <p className="eyebrow">{today}</p>
          <h1>Make today count.</h1>
          <p className="welcome-description">
            A clear space for your tasks, plans, and progress. Let&apos;s get started.
          </p>
          <Link className="primary-button" to="/tasks">
            View your tasks <ArrowRight size={17} />
          </Link>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card">
            <CheckCircle2 size={26} />
            <span>One thing at a time</span>
          </div>
          <div className="art-sparkle sparkle-one">✦</div>
          <div className="art-sparkle sparkle-two">✧</div>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR OVERVIEW</p>
          <h2>A little structure goes a long way</h2>
        </div>
      </div>

      <div className="overview-grid">
        <article className="overview-card">
          <span className="overview-icon violet"><ListTodo size={20} /></span>
          <p className="overview-label">Your task list</p>
          <h3>Everything in one place</h3>
          <p className="overview-description">
            See what&apos;s done and what still needs your attention.
          </p>
          <Link className="text-link" to="/tasks">
            Browse tasks <ArrowRight size={15} />
          </Link>
        </article>
        <article className="quote-card">
          <span className="quote-mark">“</span>
          <p className="quote-text">You don&apos;t have to see the whole staircase, just take the first step.</p>
          <p className="quote-credit">— Martin Luther King Jr.</p>
        </article>
      </div>
    </section>
  )
}

export default Home
