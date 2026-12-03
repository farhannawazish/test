import { useEffect, useState } from 'react'
import './App.css'

const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

function App() {
  const [serverStatus, setServerStatus] = useState({
    message: 'Checking server...',
    state: 'checking',
  })

  useEffect(() => {
    const controller = new AbortController()

    fetch(`${apiUrl}/api/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('The server returned an error.')
        }

        return response.json()
      })
      .then((data) => setServerStatus({ message: data.message, state: 'online' }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setServerStatus({
            message: 'Could not connect. Check the backend URL and try again.',
            state: 'offline',
          })
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="home">
      <header className="topbar">
        <a className="brand" href="/" aria-label="DeployStart home">
          <span className="brand-mark">D</span>
          DeployStart
        </a>
        <span className="topbar-label">A simple deployment demo</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR FIRST FULL-STACK DEPLOYMENT</p>
        <h1>
          One small app.
          <br />
          One big first step.
        </h1>
        <p className="intro">
          A simple React homepage connected to a tiny Express server. Build it,
          deploy it, and see how the pieces fit together.
        </p>
        <div className="status-card" role="status" aria-live="polite">
          <span className={`status-dot ${serverStatus.state}`} />
          <div>
            <p className="status-title">Backend status</p>
            <p className="status-message">{serverStatus.message}</p>
          </div>
        </div>
      </section>

      <section className="steps" aria-label="How the app is built">
        <article className="step-card">
          <span className="step-number">01</span>
          <h2>Frontend</h2>
          <p>React creates this single-page homepage.</p>
        </article>
        <article className="step-card">
          <span className="step-number">02</span>
          <h2>Backend</h2>
          <p>Express serves two small routes, including this status check.</p>
        </article>
        <article className="step-card">
          <span className="step-number">03</span>
          <h2>Deployment</h2>
          <p>Deploy each folder and connect them with one API URL.</p>
        </article>
      </section>

      <footer className="footer">
        <span>Made for learning, one step at a time.</span>
        <span>
          React <span className="footer-plus">+</span> Express
        </span>
      </footer>
    </main>
  )
}

export default App
