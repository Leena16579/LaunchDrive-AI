import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers, Sliders, Zap, CheckCircle2, Shield, Eye } from 'lucide-react';

export default function LandingPage() {
  const showcaseVisuals = [
    {
      title: 'Chery E5 Electric SUV',
      environment: 'Snowy Alpine Summit',
      style: 'Cinematic Dawn',
      tag: 'Chery E5',
      model: 'Chery E5',
      image: '/assets/showroom/chery_exterior_1.jpg'
    },
    {
      title: 'Hyper-EV Concept',
      environment: 'Luxury Showroom',
      style: 'Futuristic Neon',
      tag: 'Sedan',
      model: 'Sedan',
      image: '/assets/showroom/sedan_exterior_1.jpg'
    },
    {
      title: 'Monolith Off-Roader',
      environment: 'Desert Highway',
      style: 'Luxury Commercial',
      tag: 'SUV',
      model: 'SUV',
      image: '/assets/showroom/suv_exterior_1.jpg'
    }
  ];

  const workflowSteps = [
    {
      num: '01',
      title: 'Upload Base Vehicle',
      desc: 'Upload a studio CAD render or real-world photograph in JPG, JPEG, or PNG format.'
    },
    {
      num: '02',
      title: 'Configure Trim & Scene',
      desc: 'Select vehicle model (Chery E5, SUV, Sedan), paint color swatch, trim package, and environment.'
    },
    {
      num: '03',
      title: 'Diffusion Img2Img Synthesis',
      desc: 'Stable Diffusion preserves vehicle silhouette while rendering lighting, reflections, and backdrop.'
    },
    {
      num: '04',
      title: 'Export Campaign Assets',
      desc: 'Download ultra high-resolution marketing visuals ready for billboard, print, and digital launch.'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        overflow: 'hidden'
      }}>
        {/* Background Cinematic Vehicle Image with Dark Gradient Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("/assets/showroom/r8_exterior_1.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 55%',
          opacity: 0.35,
          zIndex: 1,
          filter: 'contrast(1.15) brightness(0.85)'
        }} />

        {/* Emerald Glow Radial Blur */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(0,0,0,0) 70%)',
          zIndex: 2,
          pointerEvents: 'none'
        }} />

        {/* Hero Content */}
        <div style={{
          position: 'relative',
          zIndex: 3,
          maxWidth: '1100px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          {/* Heading requested in prompt */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.8rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            textTransform: 'uppercase',
            marginBottom: '24px',
            textShadow: '0 4px 30px rgba(0,0,0,0.8)'
          }}>
            DRIVE YOUR BRAND <br />
            <span style={{
              background: 'linear-gradient(90deg, #ffffff 0%, #10b981 60%, #34d399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: 'none'
            }}>
              INTO THE FUTURE.
            </span>
          </h1>

          {/* Subheading requested in prompt */}
          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
            color: 'var(--text-secondary)',
            maxWidth: '780px',
            margin: '0 auto 40px auto',
            lineHeight: 1.6,
            fontWeight: 400
          }}>
            Transform a single vehicle design into an entire collection of premium marketing visuals with Generative AI.
          </p>

          {/* CTA Buttons */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
          }}>
            <Link to="/generate" className="btn-primary" style={{ padding: '16px 36px', fontSize: '0.98rem' }}>
              <span>START CREATING</span>
              <ArrowRight size={18} />
            </Link>

            <Link to="/showroom" className="btn-secondary" style={{ padding: '16px 28px', fontSize: '0.95rem' }}>
              <span>Explore 360° Studio</span>
            </Link>

            <Link to="/campaigns" className="btn-secondary" style={{ padding: '16px 28px', fontSize: '0.95rem' }}>
              <span>Saved Campaigns</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SHOWCASE SECTION: Display automotive promotional visuals below hero */}
      <section style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 24px 80px 24px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '32px',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '20px'
        }}>
          <div>
            <span style={{
              fontSize: '0.78rem',
              color: 'var(--accent-emerald)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: 700
            }}>
              CAMPAIGN CAPABILITIES
            </span>
            <h2 style={{ fontSize: '2rem', marginTop: '6px', color: '#ffffff' }}>
              Multi-Environment Launch Assets
            </h2>
          </div>
          <Link to="/generate" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            color: 'var(--accent-emerald)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 600
          }}>
            <span>Create Visual Now</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* 3 Visual Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}>
          {showcaseVisuals.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
            >
              <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                />
                <span style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  backgroundColor: 'rgba(8, 10, 13, 0.85)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--accent-emerald-light)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: 700
                }}>
                  {item.tag}
                </span>
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '12px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-subtle)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)'
                  }}>
                    <span>{item.environment}</span>
                    <span>•</span>
                    <span>{item.style}</span>
                  </div>
                  <Link
                    to="/generate"
                    state={{ preloadedSample: { imageUrl: item.image, model: item.model, name: item.title } }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.78rem',
                      color: 'var(--accent-emerald)',
                      textDecoration: 'none',
                      fontWeight: 700
                    }}
                  >
                    <span>Open in Studio</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORKFLOW STEPS SECTION */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '80px 24px'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 60px auto' }}>
            <span style={{
              fontSize: '0.78rem',
              color: 'var(--accent-emerald)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: 700
            }}>
              STREAMLINED PIPELINE
            </span>
            <h2 style={{ fontSize: '2.4rem', marginTop: '8px', color: '#ffffff' }}>
              How LaunchDrive AI Works
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '1rem' }}>
              From a single CAD snapshot or photograph to a billboard-ready multi-color, multi-environment campaign in under 30 seconds.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}>
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '32px 24px',
                  position: 'relative',
                  borderTop: '2px solid var(--accent-emerald)'
                }}
              >
                <div style={{
                  fontSize: '2.2rem',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  color: 'var(--accent-emerald)',
                  marginBottom: '16px',
                  opacity: 0.9
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontSize: '1.15rem', color: '#ffffff', marginBottom: '10px' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE COMPARISON BANNER */}
      <section style={{
        maxWidth: '1200px',
        margin: '80px auto',
        padding: '0 24px'
      }}>
        <div className="glass-panel" style={{
          padding: '48px',
          background: 'linear-gradient(135deg, rgba(21, 25, 34, 0.95) 0%, rgba(16, 185, 129, 0.08) 100%)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          <div>
            <h3 style={{ fontSize: '2rem', color: '#ffffff', marginBottom: '16px' }}>
              Eliminate $50,000+ Production Shoots
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '24px' }}>
              Traditional automotive marketing requires shipping prototypes to remote snowy peaks, renting studios, booking permits, and spending weeks in post-production. LaunchDrive AI synthesizes photorealistic campaign variations instantly.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#e2e8f0' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>Zero location scouting and transport logistics</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#e2e8f0' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>Instant color variants across the entire launch palette</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#e2e8f0' }}>
                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                <span>Pretrained Stable Diffusion Image-to-Image pipeline</span>
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            backgroundColor: 'var(--bg-primary)',
            padding: '30px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Traditional Shoot Cost</span>
              <strong style={{ color: '#ef4444' }}>$35,000 – $80,000</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>LaunchDrive AI Cost</span>
              <strong style={{ color: 'var(--accent-emerald-light)' }}>&lt; $0.05 / render</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Turnaround Time</span>
              <strong style={{ color: 'var(--accent-emerald-light)' }}>15 – 30 seconds</strong>
            </div>
            <div style={{ marginTop: '12px' }}>
              <Link to="/generate" className="btn-primary" style={{ width: '100%' }}>
                <span>Launch Studio</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
