import React from 'react';
import { Sparkles, Layers, Cpu, Compass, Sliders, CheckCircle, Code2, ShieldAlert } from 'lucide-react';

export default function AboutPage() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px', minHeight: '80vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', color: '#ffffff', letterSpacing: '-0.02em' }}>
          ABOUT LAUNCHDRIVE AI
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '750px', margin: '12px auto 0 auto', lineHeight: 1.6 }}>
          Transforming automotive visual production using multimodal generative artificial intelligence and modern full-stack web engineering.
        </p>
      </div>

      {/* OBJECTIVE AND PROBLEM STATEMENT */}
      <div className="glass-panel" style={{ padding: '36px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Compass color="var(--accent-emerald)" size={24} />
          <span>The Automotive Marketing Challenge</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.7', marginBottom: '16px' }}>
          Automakers like Chery, BMW, and Audi launch vehicles across dozens of global markets with multiple color swatches (Pearl White, Racing Red, Metallic Silver), trim levels (Standard, Sport, Luxury), and advertising campaign styles (Cinematic, Futuristic, Minimalist).
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.7' }}>
          Traditional photoshoots require physically transporting pre-production prototypes across the globe to glaciers, deserts, and luxury studios. This takes weeks, incurs astronomical logistics costs ($50,000+ per shoot), and creates significant environmental carbon footprints. LaunchDrive AI solves this by enabling marketers to synthesize high-resolution marketing assets from a single base vehicle capture.
        </p>
      </div>

      {/* SYSTEM ARCHITECTURE BREAKDOWN */}
      <div className="glass-panel" style={{ padding: '36px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Layers color="var(--accent-emerald)" size={24} />
          <span>End-to-End System Architecture</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {/* React Frontend */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: 'var(--accent-emerald)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              Tier 1: Client Layer
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
              React.js Frontend
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Built with React, Vite, and Axios. Provides vehicle swatch selection, background picker, interactive before/after comparison slider, prompt previews, and direct campaign asset downloads.
            </p>
          </div>

          {/* Node.js Backend */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: 'var(--accent-emerald)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              Tier 2: Orchestration Layer
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
              Express.js & MongoDB
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Handles Multer image uploads, synthesizes structured automotive prompts, forwards inference payloads to the Python AI service, and persists campaign metadata in MongoDB with resilient local fallback.
            </p>
          </div>

          {/* Python AI Service */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ color: 'var(--accent-emerald)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              Tier 3: Generative AI Layer
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
              FastAPI &amp; Google Gemini SDK
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Integrates Google&apos;s official <code style={{ color: '#e2e8f0' }}>google-genai</code> SDK for multimodal image-to-image editing with natural perspective, reflections, and shadow matching without local GPU overhead.
            </p>
          </div>
        </div>
      </div>

      {/* HOW MULTIMODAL AI IMAGE EDITING WORKS */}
      <div className="glass-panel" style={{ padding: '36px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Cpu color="var(--accent-emerald)" size={24} />
          <span>Multimodal AI Image-Editing Pipeline</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--accent-emerald-light)', marginBottom: '8px' }}>
              1. Vehicle Identity Conditioning
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              The uploaded vehicle capture is supplied directly to Gemini alongside preservation constraints so chassis proportions, grille, headlights, glass, badges, and alloy wheels remain authentic.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--accent-emerald-light)', marginBottom: '8px' }}>
              2. Targeted Exterior Paint Transfer
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Only painted body panels adopt the selected factory swatch or custom hex colour with metallic specular highlights, avoiding unnatural tint bleed over tires, glass, or trim.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--accent-emerald-light)', marginBottom: '8px' }}>
              3. Photographic Environment Compositing
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Real automotive backdrop photography guides lighting direction, ground contact shadows, colour temperature, and studio or outdoor reflections across the selected campaign style.
            </p>
          </div>
        </div>
      </div>

      {/* INTEGRITY & GENERATION NOTE */}
      <div style={{
        padding: '20px',
        borderRadius: 'var(--radius-sm)',
        backgroundColor: 'rgba(16, 185, 129, 0.08)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        fontSize: '0.86rem',
        color: 'var(--text-secondary)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px'
      }}>
        <ShieldAlert size={20} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong style={{ color: '#ffffff' }}>Generation Note:</strong> Multimodal cloud AI image editing aims to preserve the uploaded vehicle&apos;s silhouette, trim, and badging while transforming paint colour and surroundings. Exact preservation depends on input image clarity and model output, with zero synthetic fallback if credentials are unavailable.
        </div>
      </div>
    </div>
  );
}
