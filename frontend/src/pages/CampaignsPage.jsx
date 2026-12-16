import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Download, Trash2, Eye, Calendar, Sparkles, Filter, AlertCircle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import ComparisonSlider from '../components/ComparisonSlider';

const resolveSwatchHex = (colour = '') => {
  const lower = colour.toLowerCase();
  if (lower.includes('racing red')) return '#dc2626';
  if (lower.includes('ocean blue')) return '#2563eb';
  if (lower.includes('midnight black')) return '#18181b';
  if (lower.includes('metallic silver')) return '#94a3b8';
  const hexMatch = colour.match(/#([0-9a-fA-F]{6})/);
  if (hexMatch) return `#${hexMatch[1]}`;
  return '#f8fafc';
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [modalView, setModalView] = useState('slider');
  const [filterModel, setFilterModel] = useState('ALL');

  const fetchCampaigns = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('/api/campaigns');
      if (response.data.success) {
        setCampaigns(response.data.campaigns || []);
      }
    } catch (err) {
      console.error('Error fetching campaigns:', err);
      setError('Failed to load campaigns from the backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this campaign visual?')) return;

    try {
      const response = await axios.delete(`/api/campaigns/${id}`);
      if (response.data.success) {
        setCampaigns(campaigns.filter((c) => (c._id || c.id) !== id));
        if (selectedCampaign && (selectedCampaign._id === id || selectedCampaign.id === id)) {
          setSelectedCampaign(null);
        }
      }
    } catch (err) {
      console.error('Error deleting campaign:', err);
      alert('Failed to delete campaign.');
    }
  };

  const handleDownload = (imageUrl, model, e) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `LaunchDrive_${model}_Campaign.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredCampaigns = filterModel === 'ALL'
    ? campaigns
    : campaigns.filter((c) => c.vehicleModel.toLowerCase().includes(filterModel.toLowerCase()));

  const uniqueModels = ['ALL', ...Array.from(new Set(campaigns.map((c) => c.vehicleModel)))];

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '40px 24px', minHeight: '80vh' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: '36px',
        gap: '20px',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '24px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-emerald)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <Sparkles size={16} />
            <span>Launch Asset Repository</span>
          </div>
          <h1 style={{ fontSize: '2.5rem', color: '#ffffff', marginTop: '6px' }}>
            MY CAMPAIGNS
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
            Browse, inspect, and download generated vehicle launch visual assets.
          </p>
        </div>

        {/* Filter and Refresh */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={fetchCampaigns}
            className="btn-secondary"
            style={{ padding: '10px 16px' }}
            title="Refresh repository"
          >
            <RefreshCw size={16} />
            <span>Refresh</span>
          </button>

          <Link to="/generate" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
            <span>Create New Visual</span>
          </Link>
        </div>
      </div>

      {/* Filter Chips */}
      {uniqueModels.length > 2 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
            Filter by Model:
          </span>
          {uniqueModels.map((model) => (
            <button
              key={model}
              type="button"
              onClick={() => setFilterModel(model)}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: '1px solid',
                borderColor: filterModel === model ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                backgroundColor: filterModel === model ? 'var(--accent-emerald-subtle)' : 'var(--bg-secondary)',
                color: filterModel === model ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer'
              }}
            >
              {model}
            </button>
          ))}
        </div>
      )}

      {/* Content Area */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-secondary)' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: '3px solid rgba(16, 185, 129, 0.2)',
            borderTopColor: 'var(--accent-emerald)',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px auto'
          }} />
          <p>Loading campaign visuals...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', maxWidth: '500px', margin: '40px auto' }}>
          <AlertCircle size={40} color="#ef4444" style={{ marginBottom: '16px' }} />
          <h3 style={{ color: '#ffffff', marginBottom: '8px' }}>Connection Notice</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
            {error} Make sure your Express backend server is running on port 5000.
          </p>
          <button type="button" onClick={fetchCampaigns} className="btn-primary">
            Retry Connection
          </button>
        </div>
      ) : filteredCampaigns.length === 0 ? (
        <div className="glass-panel" style={{ padding: '60px 24px', textAlign: 'center', maxWidth: '600px', margin: '40px auto' }}>
          <Sparkles size={48} color="var(--accent-emerald)" style={{ marginBottom: '16px', opacity: 0.8 }} />
          <h3 style={{ fontSize: '1.5rem', color: '#ffffff', marginBottom: '8px' }}>
            No Saved Campaigns Found
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '28px', lineHeight: 1.6 }}>
            You haven't generated any marketing visuals yet. Head over to the generator to synthesize your first automotive visual campaign.
          </p>
          <Link to="/generate" className="btn-primary" style={{ padding: '14px 28px' }}>
            Start Generating Visuals
          </Link>
        </div>
      ) : (
        /* Campaign Gallery Grid */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {filteredCampaigns.map((item) => {
            const id = item._id || item.id;
            const createdDate = item.createdAt ? new Date(item.createdAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }) : 'Recently';

            return (
              <div
                key={id}
                className="glass-panel"
                onClick={() => setSelectedCampaign(item)}
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  position: 'relative'
                }}
              >
                {/* Visual Thumbnail */}
                <div style={{ position: 'relative', height: '220px', backgroundColor: '#07090c' }}>
                  <img
                    src={item.generatedImagePath}
                    alt={item.vehicleModel}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  {/* Style Chip */}
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    backgroundColor: 'rgba(8, 10, 13, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--accent-emerald-light)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                  }}>
                    {item.campaignStyle}
                  </span>
                </div>

                {/* Card Details */}
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 700 }}>
                        {item.vehicleModel}
                      </h3>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Trim: {item.trimLevel || 'Standard'}
                      </div>
                    </div>

                    {/* Colour Badge */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: 'var(--bg-secondary)',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      color: '#e2e8f0'
                    }}>
                      <div style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: resolveSwatchHex(item.vehicleColour),
                        border: '1px solid rgba(255,255,255,0.4)'
                      }} />
                      <span>{item.vehicleColour}</span>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                    Environment: <strong style={{ color: '#e2e8f0' }}>{item.backgroundEnvironment}</strong>
                  </div>

                  {/* Card Footer: Date and Actions */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '14px',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={13} />
                      <span>{createdDate}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={(e) => handleDownload(item.generatedImagePath, item.vehicleModel, e)}
                        title="Download image"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: '4px',
                          color: '#ffffff',
                          padding: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <Download size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleDelete(id, e)}
                        title="Delete campaign"
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          borderRadius: '4px',
                          color: '#ef4444',
                          padding: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* INSPECTION MODAL */}
      {selectedCampaign && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '24px'
        }} onClick={() => setSelectedCampaign(null)}>
          <div
            className="glass-panel"
            style={{
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '12px', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.6rem', color: '#ffffff' }}>
                {selectedCampaign.vehicleModel} – {selectedCampaign.vehicleColour}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {selectedCampaign.originalImagePath && (
                  <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-secondary)', padding: '4px', borderRadius: 'var(--radius-sm)' }}>
                    <button
                      type="button"
                      onClick={() => setModalView('slider')}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '4px',
                        border: 'none',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        backgroundColor: modalView === 'slider' ? 'var(--accent-emerald)' : 'transparent',
                        color: modalView === 'slider' ? '#061a10' : 'var(--text-secondary)'
                      }}
                    >
                      Before / After
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalView('single')}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '4px',
                        border: 'none',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        backgroundColor: modalView === 'single' ? 'var(--accent-emerald)' : 'transparent',
                        color: modalView === 'single' ? '#061a10' : 'var(--text-secondary)'
                      }}
                    >
                      Full Render
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCampaign(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                  &times;
                </button>
              </div>
            </div>

            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '24px', backgroundColor: '#07090c' }}>
              {modalView === 'slider' && selectedCampaign.originalImagePath ? (
                <ComparisonSlider
                  originalImage={selectedCampaign.originalImagePath}
                  generatedImage={selectedCampaign.generatedImagePath}
                  originalLabel="Original Base"
                  generatedLabel="Generated Visual"
                />
              ) : (
                <img
                  src={selectedCampaign.generatedImagePath}
                  alt="Generated Campaign Visual"
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '500px', objectFit: 'contain' }}
                />
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              <div>Trim Level: <strong style={{ color: '#ffffff' }}>{selectedCampaign.trimLevel}</strong></div>
              <div>Campaign Style: <strong style={{ color: '#ffffff' }}>{selectedCampaign.campaignStyle}</strong></div>
              <div>Environment: <strong style={{ color: '#ffffff' }}>{selectedCampaign.backgroundEnvironment}</strong></div>
              <div>Date: <strong style={{ color: '#ffffff' }}>{new Date(selectedCampaign.createdAt).toLocaleString()}</strong></div>
              <div style={{ gridColumn: 'span 2' }}>
                Prompt: <em style={{ color: '#cbd5e1' }}>"{selectedCampaign.finalPrompt}"</em>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button
                type="button"
                onClick={() => handleDownload(selectedCampaign.generatedImagePath, selectedCampaign.vehicleModel, { stopPropagation: () => {} })}
                className="btn-primary"
              >
                <Download size={16} />
                <span>Download Visual</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
