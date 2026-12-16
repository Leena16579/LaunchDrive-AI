import React from 'react';
import { Sparkles, Layers, Cpu, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '48px 24px 32px 24px',
      marginTop: '80px',
      color: 'var(--text-secondary)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '40px',
        marginBottom: '40px'
      }}>
        {/* Brand Column */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '16px'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #10b981 0%, #064e3b 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sparkles size={18} color="#ffffff" />
            </div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.2rem',
              fontWeight: 800,
              color: '#ffffff'
            }}>
              LAUNCHDRIVE <span style={{ color: 'var(--accent-emerald)' }}>AI</span>
            </span>
          </div>
          <p style={{ fontSize: '0.88rem', lineHeight: '1.7', color: 'var(--text-muted)' }}>
            Next-generation automotive marketing visual platform. Powered by Hugging Face Diffusers, Stable Diffusion Img2Img, PyTorch, Node.js, and React.
          </p>
        </div>

        {/* Tech Stack Pillars */}
        <div>
          <h4 style={{
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#ffffff',
            marginBottom: '16px'
          }}>
            Architecture Highlights
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={16} color="var(--accent-emerald)" />
              <span>PyTorch & Hugging Face Diffusers</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={16} color="var(--accent-emerald)" />
              <span>Stable Diffusion Img2Img Conditioning</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="var(--accent-emerald)" />
              <span>Full-Stack MERN Architecture</span>
            </li>
          </ul>
        </div>

        {/* Engineering Reliability */}
        <div>
          <h4 style={{
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#ffffff',
            marginBottom: '16px'
          }}>
            Production Architecture
          </h4>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Engineered with clear separation of concerns: React handles visual parameters, Express coordinates data pipelines & storage, and FastAPI executes real latent diffusion inference.
          </p>
        </div>
      </div>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        paddingTop: '24px',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <span>&copy; {new Date().getFullYear()} LaunchDrive AI. All rights reserved.</span>
        <span>Automotive Marketing Visual Platform</span>
      </div>
    </footer>
  );
}
