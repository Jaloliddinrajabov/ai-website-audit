import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Activity, Zap, Shield, Sparkles } from 'lucide-react';
import './Home.css';

const Home = ({ setAuditData }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleAudit = async (e) => {
    e.preventDefault();
    if (!url) return;

    // Basic URL validation
    let formattedUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      formattedUrl = 'https://' + url;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3001/api/audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: formattedUrl }),
      });

      if (!response.ok) {
        throw new Error('Failed to perform audit');
      }

      const data = await response.json();
      setAuditData(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'An error occurred during the audit.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      {/* Background Elements */}
      <div className="bg-glow top-left"></div>
      <div className="bg-glow bottom-right"></div>

      <header className="home-header">
        <div className="logo">
          <Sparkles className="logo-icon" />
          <span>NexusAudit AI</span>
        </div>
      </header>

      <main className="home-main">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            Unlock the true <span className="text-gradient">potential</span> of your website
          </h1>
          <p className="hero-subtitle">
            Get instant AI-powered insights on SEO, performance, accessibility, and UX to outrank your competitors.
          </p>

          <form className="audit-form glass-panel" onSubmit={handleAudit}>
            <div className="input-wrapper">
              <Search className="input-icon text-muted" size={20} />
              <input
                type="text"
                className="url-input"
                placeholder="Enter your website URL (e.g., example.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={loading}
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading || !url}>
              {loading ? (
                <>
                  <Activity className="animate-spin" size={20} />
                  Analyzing...
                </>
              ) : (
                'Run Free Audit'
              )}
            </button>
          </form>
          {error && <p className="error-message">{error}</p>}
        </div>

        <div className="features-grid">
          <div className="feature-card glass-panel animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="feature-icon-wrapper seo">
              <Search size={24} />
            </div>
            <h3>Deep SEO Analysis</h3>
            <p>Uncover technical SEO issues that are holding back your rankings.</p>
          </div>
          <div className="feature-card glass-panel animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="feature-icon-wrapper perf">
              <Zap size={24} />
            </div>
            <h3>Performance Profiling</h3>
            <p>Identify bottlenecks and optimize load times for lightning-fast speeds.</p>
          </div>
          <div className="feature-card glass-panel animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="feature-icon-wrapper access">
              <Shield size={24} />
            </div>
            <h3>Accessibility Check</h3>
            <p>Ensure your site is usable by everyone, complying with WCAG standards.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
