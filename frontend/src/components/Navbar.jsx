import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Image as ImageIcon, History, Info, Activity, ArrowRight } from 'lucide-react';
import axios from 'axios';

export default function Navbar() {
  const location = useLocation();
  const [aiStatus, setAiStatus] = useState({
    online: false,
    color: '#f59e0b',
    label: 'Checking...'
  });

  useEffect(() => {
    let mounted = true;
    const checkHealth = () => {
      axios
        .get('/api/health')
        .then((res) => {
          if (!mounted) return;
          const ai = res.data?.aiService;
          if (ai?.online && ai?.pipeline_ready) {
            setAiStatus({
              online: true,
              color: '#10b981',
              label: ai.provider ? 'Gemini AI Ready' : 'AI Engine Ready'
            });
          } else if (ai?.online && ai.api_configured === false) {
            setAiStatus({
              online: true,
              color: '#f59e0b',
              label: 'API Key Needed'
            });
          } else if (ai?.online) {
            setAiStatus({
              online: true,
              color: '#f59e0b',
              label: 'Initializing AI...'
            });
          } else {
            setAiStatus({
              online: false,
              color: '#ef4444',
              label: 'AI Service Offline'
            });
          }
        })
        .catch(() => {
          if (!mounted) return;
          setAiStatus({
            online: false,
            color: '#ef4444',
            label: 'Backend Offline'
          });
        });
    };

    checkHealth();
    const timer = setInterval(checkHealth, 15000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/showroom', label: '360° Studio' },
    { to: '/generate', label: 'Generate Visuals' },
    { to: '/campaigns', label: 'My Campaigns' },
    { to: '/about', label: 'About' },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(8, 10, 13, 0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '16px 24px',
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          textDecoration: 'none',
          color: '#ffffff'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #10b981 0%, #064e3b 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)',
            border: '1px solid #34d399'
          }}>
            <Sparkles size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>LAUNCHDRIVE</span>
              <span style={{ color: 'var(--accent-emerald)' }}>AI</span>
            </div>
            <div style={{
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: 600
            }}>
              Automotive Generative AI Studio
            </div>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  padding: '8px 18px',
                  borderRadius: '6px',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.06)' : 'transparent',
                  border: isActive ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid transparent',
                  transition: 'all 0.2s ease'
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Status Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            background: 'var(--bg-secondary)',
            borderRadius: '20px',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: aiStatus.color,
              boxShadow: aiStatus.online ? `0 0 8px ${aiStatus.color}` : 'none'
            }} />
            <span>{aiStatus.label}</span>
          </div>

          <Link to="/generate" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.8rem' }}>
            <span>Create Visual</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
