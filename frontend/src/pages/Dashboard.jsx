import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, AlertCircle, CheckCircle, Info } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import './Dashboard.css';

const ScoreCard = ({ title, score, type, delay }) => {
  let color = 'var(--success)';
  if (score < 50) color = 'var(--error)';
  else if (score < 80) color = 'var(--warning)';

  return (
    <div className="score-card glass-panel animate-fade-in" style={{ animationDelay: delay }}>
      <h3 className="score-title">{title}</h3>
      <div className="score-circle-wrapper">
        <svg viewBox="0 0 36 36" className="circular-chart">
          <path
            className="circle-bg"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="circle"
            strokeDasharray={`${score}, 100`}
            style={{ stroke: color }}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <text x="18" y="20.35" className="percentage">{score}</text>
        </svg>
      </div>
      <p className="score-status" style={{ color }}>
        {score >= 80 ? 'Good' : score >= 50 ? 'Needs Improvement' : 'Poor'}
      </p>
    </div>
  );
};

const Dashboard = ({ auditData }) => {
  const navigate = useNavigate();
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!auditData) {
      navigate('/');
    }
  }, [auditData, navigate]);

  if (!auditData) return null;

  const handleExport = () => {
    setExporting(true);
    // Mock export to CSV
    setTimeout(() => {
      const csvContent = "data:text/csv;charset=utf-8," 
        + "Metric,Score\n"
        + `SEO,${auditData.scores.seo}\n`
        + `Performance,${auditData.scores.performance}\n`
        + `Accessibility,${auditData.scores.accessibility}\n`
        + `UX,${auditData.scores.ux}\n`;
      
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `audit_report_${new Date().getTime()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setExporting(false);
    }, 1500);
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'High': return <AlertCircle size={18} color="var(--error)" />;
      case 'Medium': return <Info size={18} color="var(--warning)" />;
      case 'Low': return <CheckCircle size={18} color="var(--success)" />;
      default: return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header glass-panel">
        <div className="header-left">
          <button className="btn-icon" onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="header-title">Audit Report</h1>
            <p className="header-subtitle">{auditData.url}</p>
          </div>
        </div>
        <button className="btn-secondary" onClick={handleExport} disabled={exporting}>
          <Download size={18} />
          {exporting ? 'Exporting...' : 'Export CSV'}
        </button>
      </header>

      <main className="dashboard-main">
        <section className="section-overview">
          <h2 className="section-title">Overview Scores</h2>
          <div className="scores-grid">
            <ScoreCard title="Performance" score={auditData.scores.performance} delay="0.1s" />
            <ScoreCard title="Accessibility" score={auditData.scores.accessibility} delay="0.2s" />
            <ScoreCard title="Best Practices (UX)" score={auditData.scores.ux} delay="0.3s" />
            <ScoreCard title="SEO" score={auditData.scores.seo} delay="0.4s" />
          </div>
        </section>

        <div className="dashboard-row">
          <section className="section-charts glass-panel animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <h2 className="section-title">Load Performance Metrics (ms)</h2>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={auditData.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickMargin={10} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="section-recommendations glass-panel animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <h2 className="section-title">
              <span className="text-gradient">AI</span> Recommendations
            </h2>
            <div className="recommendations-list">
              {auditData.recommendations.map((rec, idx) => (
                <div key={idx} className="recommendation-item">
                  <div className="rec-header">
                    <span className={`badge badge-${rec.type.toLowerCase()}`}>{rec.type}</span>
                    <div className="impact-indicator">
                      {getImpactIcon(rec.impact)}
                      <span className="impact-text">{rec.impact} Impact</span>
                    </div>
                  </div>
                  <h4 className="rec-title">{rec.title}</h4>
                  <p className="rec-description">{rec.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
