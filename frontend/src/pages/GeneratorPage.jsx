import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import {
  Upload,
  Sparkles,
  Download,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Eye,
  Sliders,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Layers,
  Palette,
  Compass,
  FileCheck,
  Maximize2
} from 'lucide-react';
import ComparisonSlider from '../components/ComparisonSlider';

export default function GeneratorPage() {
  // --- FORM STATES ---
  const [vehicleFile, setVehicleFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [fileError, setFileError] = useState('');

  // Step 2: Vehicle Model
  const [vehicleModel, setVehicleModel] = useState('Chery E5');
  const [customModelText, setCustomModelText] = useState('');

  // Step 3: Vehicle Colour
  const [vehicleColour, setVehicleColour] = useState('Pearl White');
  const [customColourHex, setCustomColourHex] = useState('#10b981');

  // Step 4: Trim Selection
  const [trimLevel, setTrimLevel] = useState('Premium');

  // Step 5: Background Environment
  const [backgroundEnvironment, setBackgroundEnvironment] = useState('Snowy Mountains');

  // Step 6: Campaign Style
  const [campaignStyle, setCampaignStyle] = useState('Cinematic');

  // Step 7: Custom Prompt
  const [customPrompt, setCustomPrompt] = useState(
    'dramatic rim lighting, realistic reflections on glossy paint, commercial automotive photography, 8k resolution'
  );

  // Output & Variation Settings
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('auto');
  const [seed, setSeed] = useState('');
  const [aiHealth, setAiHealth] = useState(null);

  // --- GENERATION & RESULT STATES ---
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState('');
  const [generatedCampaign, setGeneratedCampaign] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [viewMode, setViewMode] = useState('slider'); // 'slider', 'side-by-side', 'single'

  const location = useLocation();
  const fileInputRef = useRef(null);

  const [sampleVehicles, setSampleVehicles] = useState([]);
  const [loadingSampleId, setLoadingSampleId] = useState('');

  const loadImageUrlAsFile = async (imageUrl, label = 'sample-vehicle', modelHint = '') => {
    try {
      setFileError('');
      setLoadingSampleId(imageUrl);
      const res = await fetch(imageUrl);
      if (!res.ok) throw new Error('Failed to load sample asset');
      const blob = await res.blob();
      const ext = blob.type.includes('png') ? 'png' : 'jpg';
      const file = new File([blob], `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${ext}`, {
        type: blob.type || 'image/jpeg'
      });
      setVehicleFile(file);
      setFilePreview(URL.createObjectURL(blob));
      if (modelHint && ['Chery E5', 'SUV', 'Sedan', 'Custom Model'].includes(modelHint)) {
        setVehicleModel(modelHint);
      }
    } catch (err) {
      setFileError(`Could not load sample image: ${err.message}`);
    } finally {
      setLoadingSampleId('');
    }
  };

  useEffect(() => {
    axios
      .get('/api/health')
      .then((res) => {
        if (res.data?.aiService) {
          setAiHealth(res.data.aiService);
        }
      })
      .catch(() => {
        setAiHealth({ online: false });
      });
  }, []);

  useEffect(() => {
    axios
      .get('/api/samples')
      .then((res) => {
        if (res.data?.success && Array.isArray(res.data.samples)) {
          setSampleVehicles(res.data.samples);
        }
      })
      .catch(() => {
        // Silent fallback if backend not yet reachable
      });
  }, []);

  useEffect(() => {
    const preloaded = location.state?.preloadedSample;
    if (preloaded?.imageUrl) {
      loadImageUrlAsFile(preloaded.imageUrl, preloaded.name || 'showroom-vehicle', preloaded.model || '');
    }
  }, [location.state]);

  // Options configuration as specified in requirements
  const modelOptions = ['Chery E5', 'SUV', 'Sedan', 'Custom Model'];

  const colourOptions = [
    { label: 'Pearl White', hex: '#f8fafc', border: '#cbd5e1' },
    { label: 'Midnight Black', hex: '#18181b', border: '#3f3f46' },
    { label: 'Metallic Silver', hex: '#94a3b8', border: '#cbd5e1' },
    { label: 'Racing Red', hex: '#dc2626', border: '#ef4444' },
    { label: 'Ocean Blue', hex: '#2563eb', border: '#3b82f6' },
    { label: 'Custom', hex: customColourHex, border: 'var(--accent-emerald)' }
  ];

  const trimOptions = ['Standard', 'Premium', 'Sport', 'Luxury'];

  const backgroundOptions = [
    { label: 'Snowy Mountains', desc: 'Snow-capped alpine pass with crisp morning reflections' },
    { label: 'Modern City', desc: 'Sleek metropolitan glass towers and wet asphalt reflections' },
    { label: 'Desert Highway', desc: 'Endless canyon sunburst and golden hour dust trail' },
    { label: 'Futuristic Studio', desc: 'Dark infinity studio with neon floor light tubes' },
    { label: 'Forest Road', desc: 'Curved coastal highway through lush evergreen redwoods' },
    { label: 'Luxury Showroom', desc: 'Architectural gallery with polished marble and spotlighting' },
    { label: 'Keep Original Scene', desc: 'Preserve uploaded scene background while recoloring paint' }
  ];

  const styleOptions = [
    'Cinematic',
    'Luxury',
    'Sporty',
    'Futuristic',
    'Minimalist',
    'Professional Advertisement'
  ];

  // Dynamic automotive prompt synthesizer
  const effectiveModel = vehicleModel === 'Custom Model' ? (customModelText.trim() || 'Custom Vehicle') : vehicleModel;
  const effectiveColour = vehicleColour === 'Custom' ? `custom colored (${customColourHex})` : vehicleColour;

  const synthesizedPrompt = `A professional automotive marketing visual of a ${effectiveColour} ${effectiveModel} (${trimLevel} trim), situated in ${backgroundEnvironment}. ${campaignStyle} commercial campaign aesthetic, premium automotive photography, studio rim lighting, realistic reflection on glossy car paint, crisp wheel details, high-end vehicle advertisement${
    customPrompt.trim() ? `, ${customPrompt.trim()}` : ''
  }`;

  // File Upload Handlers
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    validateAndSetFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const validateAndSetFile = (file) => {
    setFileError('');
    if (!file) return;

    // Check valid extensions
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setFileError('Invalid file type. Please upload a JPG, JPEG, or PNG image.');
      return;
    }

    // Check max size: 15MB
    if (file.size > 15 * 1024 * 1024) {
      setFileError('File size exceeds 15MB. Please upload an image under 15MB.');
      return;
    }

    setVehicleFile(file);
    const objectUrl = URL.createObjectURL(file);
    setFilePreview(objectUrl);
  };

  const generateCampaignVisual = async (overrideSeed = null) => {
    if (isGenerating) return;
    if (!vehicleFile) {
      setFileError('Please upload a base vehicle image to begin generation.');
      return;
    }

    const activeSeed = overrideSeed !== null ? overrideSeed : (seed.trim() !== '' ? seed.trim() : '');

    setIsGenerating(true);
    setErrorMessage('');
    setGenerationStage('Uploading base vehicle asset...');

    const formData = new FormData();
    formData.append('image', vehicleFile);
    formData.append('vehicleModel', effectiveModel);
    formData.append('vehicleColour', effectiveColour);
    formData.append('trimLevel', trimLevel);
    formData.append('backgroundEnvironment', backgroundEnvironment);
    formData.append('campaignStyle', campaignStyle);
    formData.append('customPrompt', customPrompt);
    formData.append('aspectRatio', aspectRatio);
    if (activeSeed !== '') {
      formData.append('seed', String(activeSeed));
    }

    let stageTimer = null;
    try {
      stageTimer = setTimeout(() => {
        setGenerationStage('Editing vehicle paint & scene via Google Gemini AI...');
      }, 1200);

      const response = await axios.post('/api/generate', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 240000 // 4 minutes
      });

      if (response.data.success && response.data.campaign) {
        setGeneratedCampaign(response.data.campaign);
        if (response.data.campaign.generationParameters?.seed != null) {
          setSeed(String(response.data.campaign.generationParameters.seed));
        }
        setGenerationStage('Completed!');
      } else {
        throw new Error(response.data.message || 'Generation failed');
      }
    } catch (err) {
      console.error('Generation Error:', err);
      const detail = err.response?.data?.detail || err.response?.data?.message || err.message || 'Error communicating with AI backend';
      setErrorMessage(detail);
    } finally {
      if (stageTimer) clearTimeout(stageTimer);
      setIsGenerating(false);
    }
  };

  const handleGenerate = () => generateCampaignVisual();

  // Direct download helper
  const handleDownload = (imageUrl, filename) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename || `LaunchDrive-${effectiveModel.replace(/\s+/g, '_')}-Campaign.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate another variation with a fresh random seed
  const handleRegenerateVariation = () => {
    const nextSeed = String(Math.floor(Math.random() * 900000) + 100000);
    setSeed(nextSeed);
    generateCampaignVisual(nextSeed);
  };

  const activeProviderLabel = aiHealth?.provider || 'Google Gemini';
  const activeModelLabel = aiHealth?.model_id || 'gemini-2.5-flash-image';

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '36px 24px' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '28px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-emerald)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <Sparkles size={16} />
            <span>Automotive Generative AI Studio</span>
          </div>
          <h1 style={{ fontSize: '2.5rem', color: '#ffffff', marginTop: '6px' }}>
            CAMPAIGN VISUAL GENERATOR
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '6px' }}>
            Configure vehicle variant, paint swatch, environment, and campaign style to edit your vehicle with AI.
          </p>
        </div>

        <div style={{
          padding: '10px 14px',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          fontSize: '0.78rem',
          color: 'var(--text-secondary)'
        }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Active Image Editing Engine
          </div>
          <div style={{ color: '#ffffff', fontWeight: 700, marginTop: '2px' }}>
            {activeProviderLabel} • <span style={{ color: 'var(--accent-emerald-light)' }}>{activeModelLabel}</span>
          </div>
        </div>
      </div>

      {aiHealth && !aiHealth.pipeline_ready && (
        <div style={{
          marginBottom: '24px',
          padding: '14px 18px',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          border: '1px solid rgba(245, 158, 11, 0.45)',
          color: '#fde68a',
          fontSize: '0.86rem',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <AlertCircle size={18} style={{ flexShrink: 0, color: '#f59e0b' }} />
          <div>
            {!aiHealth.online
              ? 'Python AI Service is currently offline. Start the FastAPI server on port 8000 before generating.'
              : !aiHealth.api_configured
                ? 'GEMINI_API_KEY is not configured in ai-service/.env. Add your API key and restart the AI service to generate real visuals.'
                : aiHealth.loading_status || 'AI engine is initializing.'}
          </div>
        </div>
      )}

      {/* 2-COLUMN LAYOUT AS REQUIRED */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
        gap: '32px',
        alignItems: 'start'
      }}>
        {/* ======================================================== */}
        {/* LEFT SECTION: CONFIGURATION PANEL                        */}
        {/* ======================================================== */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* STEP 1: UPLOAD BASE VEHICLE IMAGE */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label className="form-label">
                STEP 1: UPLOAD BASE VEHICLE IMAGE <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>JPG, JPEG, PNG (max 15MB)</span>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              style={{
                border: fileError ? '2px dashed #ef4444' : '2px dashed var(--border-medium)',
                borderRadius: 'var(--radius-md)',
                padding: filePreview ? '12px' : '36px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                backgroundColor: 'var(--bg-secondary)',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/jpg,image/webp"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />

              {filePreview ? (
                <div style={{ position: 'relative' }}>
                  <img
                    src={filePreview}
                    alt="Vehicle preview"
                    style={{
                      maxHeight: '220px',
                      width: '100%',
                      objectFit: 'contain',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: '#0a0d12'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    backgroundColor: 'rgba(8, 10, 13, 0.85)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '0.72rem',
                    color: 'var(--accent-emerald-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <FileCheck size={14} />
                    <span>Click to change</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-card-hover)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-subtle)'
                  }}>
                    <Upload size={22} color="var(--accent-emerald)" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.95rem' }}>
                      Drag & Drop base vehicle image here
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      or click to browse your local CAD renders or photos
                    </div>
                  </div>
                </div>
              )}
            </div>

            {fileError && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontSize: '0.82rem', marginTop: '8px' }}>
                <AlertCircle size={14} />
                <span>{fileError}</span>
              </div>
            )}

            {/* Quick-Pick Preloaded Sample Vehicles */}
            {sampleVehicles.length > 0 && (
              <div style={{ marginTop: '14px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '8px' }}>
                  Or Load a Sample Vehicle Instantly:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '8px' }}>
                  {sampleVehicles.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => loadImageUrlAsFile(sample.imageUrl, sample.name, sample.model)}
                      className="selection-chip"
                      title={sample.description}
                      style={{ padding: '6px 8px', flexDirection: 'column', alignItems: 'flex-start', gap: '6px' }}
                    >
                      <img
                        src={sample.imageUrl}
                        alt={sample.name}
                        style={{ width: '100%', height: '54px', objectFit: 'cover', borderRadius: '4px', backgroundColor: '#0a0d12' }}
                      />
                      <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#e2e8f0', textAlign: 'left', lineHeight: 1.25 }}>
                        {loadingSampleId === sample.imageUrl ? 'Loading...' : sample.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* STEP 2: VEHICLE MODEL SELECTION */}
          <div>
            <label className="form-label">STEP 2: VEHICLE MODEL</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {modelOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setVehicleModel(opt)}
                  className={`selection-chip ${vehicleModel === opt ? 'active' : ''}`}
                  style={{ justifyContent: 'center', fontWeight: 600 }}
                >
                  {opt}
                </button>
              ))}
            </div>

            {vehicleModel === 'Custom Model' && (
              <div style={{ marginTop: '10px' }}>
                <input
                  type="text"
                  placeholder="Enter custom vehicle model (e.g. Chery Tiggo 8 Pro, Electric Coupe)..."
                  value={customModelText}
                  onChange={(e) => setCustomModelText(e.target.value)}
                  className="input-field"
                />
              </div>
            )}
          </div>

          {/* STEP 3: VEHICLE COLOUR WITH SWATCHES */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>
                STEP 3: VEHICLE COLOUR
              </label>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-emerald-light)', fontWeight: 600 }}>
                Selected: {vehicleColour}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
              {colourOptions.map((col) => (
                <button
                  key={col.label}
                  type="button"
                  onClick={() => setVehicleColour(col.label)}
                  className={`selection-chip ${vehicleColour === col.label ? 'active' : ''}`}
                >
                  <span
                    className="swatch-circle"
                    style={{ backgroundColor: col.hex, borderColor: col.border }}
                  />
                  <span>{col.label}</span>
                </button>
              ))}
            </div>

            {vehicleColour === 'Custom' && (
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'var(--bg-secondary)', padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                <input
                  type="color"
                  value={customColourHex}
                  onChange={(e) => setCustomColourHex(e.target.value)}
                  style={{ width: '36px', height: '36px', border: 'none', background: 'none', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Selected Hex: <strong style={{ color: '#ffffff' }}>{customColourHex}</strong>
                </span>
              </div>
            )}
          </div>

          {/* STEP 4: VEHICLE TRIM */}
          <div>
            <label className="form-label">STEP 4: VEHICLE TRIM / VARIANT</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {trimOptions.map((trim) => (
                <button
                  key={trim}
                  type="button"
                  onClick={() => setTrimLevel(trim)}
                  className={`selection-chip ${trimLevel === trim ? 'active' : ''}`}
                  style={{ justifyContent: 'center' }}
                >
                  {trim}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 5: BACKGROUND ENVIRONMENT */}
          <div>
            <label className="form-label">STEP 5: BACKGROUND / ENVIRONMENT</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
              {backgroundOptions.map((env) => (
                <button
                  key={env.label}
                  type="button"
                  onClick={() => setBackgroundEnvironment(env.label)}
                  className={`selection-chip ${backgroundEnvironment === env.label ? 'active' : ''}`}
                  style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '12px' }}
                >
                  <strong style={{ color: '#ffffff' }}>{env.label}</strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px', textAlign: 'left' }}>
                    {env.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 6: CAMPAIGN STYLE */}
          <div>
            <label className="form-label">STEP 6: CAMPAIGN ADVERTISING STYLE</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '8px' }}>
              {styleOptions.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setCampaignStyle(style)}
                  className={`selection-chip ${campaignStyle === style ? 'active' : ''}`}
                  style={{ justifyContent: 'center', textAlign: 'center' }}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 7: OPTIONAL CUSTOM PROMPT */}
          <div>
            <label className="form-label">STEP 7: CUSTOM PROMPT (OPTIONAL)</label>
            <textarea
              rows={3}
              placeholder="e.g. Create a premium cinematic advertisement featuring this white electric SUV driving through snowy mountains, with dramatic lighting..."
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="input-field"
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* SYNTHESIZED AI PROMPT PREVIEW */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            padding: '14px',
            fontSize: '0.8rem'
          }}>
            <div style={{ color: 'var(--accent-emerald-light)', fontWeight: 700, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Synthesized AI Editing Brief:
            </div>
            <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>
              "{synthesizedPrompt}"
            </div>
          </div>

          {/* OUTPUT & VARIATION CONTROLS (COLLAPSIBLE) */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '4px 0'
              }}
            >
              <Sliders size={14} />
              <span>Output Aspect Ratio & Variation Seed</span>
              {showAdvanced ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {showAdvanced && (
              <div style={{
                marginTop: '12px',
                padding: '16px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    Output Aspect Ratio
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
                    {['auto', '16:9', '3:2', '4:3', '1:1'].map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => setAspectRatio(ratio)}
                        className={`selection-chip ${aspectRatio === ratio ? 'active' : ''}`}
                        style={{ justifyContent: 'center', padding: '8px 6px', fontSize: '0.78rem' }}
                      >
                        {ratio === 'auto' ? 'Auto' : ratio}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', marginBottom: '6px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Variation Seed (optional)</span>
                    <button
                      type="button"
                      onClick={() => setSeed(String(Math.floor(Math.random() * 900000) + 100000))}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--accent-emerald-light)',
                        cursor: 'pointer',
                        fontSize: '0.76rem',
                        fontWeight: 600
                      }}
                    >
                      Randomize Seed
                    </button>
                  </div>
                  <input
                    type="number"
                    min="0"
                    placeholder="Auto (fresh seed each run)"
                    value={seed}
                    onChange={(e) => setSeed(e.target.value)}
                    className="input-field"
                  />
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                    Clicking &quot;Generate Another&quot; automatically rolls a new seed and subtle angle/lighting variation.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* GENERATE BUTTON */}
          <div>
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !vehicleFile}
              className="btn-primary pulsing-emerald"
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '1rem',
                boxShadow: isGenerating ? 'none' : '0 4px 25px rgba(16, 185, 129, 0.4)'
              }}
            >
              {isGenerating ? (
                <>
                  <RotateCcw size={18} className="spin-icon" style={{ animation: 'spin 1.2s linear infinite' }} />
                  <span>GENERATING VISUAL ({generationStage || 'Processing'})...</span>
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>GENERATE CAMPAIGN VISUAL</span>
                </>
              )}
            </button>
          </div>

          {errorMessage && (
            <div style={{
              padding: '14px',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid #ef4444',
              borderRadius: 'var(--radius-sm)',
              color: '#fca5a5',
              fontSize: '0.85rem'
            }}>
              <strong>Error:</strong> {errorMessage}
            </div>
          )}

        </div>

        {/* ======================================================== */}
        {/* RIGHT SECTION: RESULT PREVIEW & ACTION PANEL             */}
        {/* ======================================================== */}
        <div className="glass-panel" style={{ padding: '32px', position: 'sticky', top: '100px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                OUTPUT PREVIEW
              </span>
              <h2 style={{ fontSize: '1.4rem', color: '#ffffff', marginTop: '2px' }}>
                Marketing Asset Visual
              </h2>
            </div>

            {/* View Mode Switcher */}
            {generatedCampaign && filePreview && (
              <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-secondary)', padding: '4px', borderRadius: 'var(--radius-sm)' }}>
                <button
                  type="button"
                  onClick={() => setViewMode('slider')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    backgroundColor: viewMode === 'slider' ? 'var(--accent-emerald)' : 'transparent',
                    color: viewMode === 'slider' ? '#061a10' : 'var(--text-secondary)'
                  }}
                >
                  Slider
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('side-by-side')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    backgroundColor: viewMode === 'side-by-side' ? 'var(--accent-emerald)' : 'transparent',
                    color: viewMode === 'side-by-side' ? '#061a10' : 'var(--text-secondary)'
                  }}
                >
                  Side-by-Side
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('single')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    backgroundColor: viewMode === 'single' ? 'var(--accent-emerald)' : 'transparent',
                    color: viewMode === 'single' ? '#061a10' : 'var(--text-secondary)'
                  }}
                >
                  Full Render
                </button>
              </div>
            )}
          </div>

          {/* MAIN VISUAL CANVAS */}
          <div style={{
            position: 'relative',
            minHeight: '360px',
            backgroundColor: '#07090c',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {isGenerating ? (
              /* Generating Loader State */
              <div style={{ textAlign: 'center', padding: '40px 24px', maxWidth: '380px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  border: '3px solid rgba(16, 185, 129, 0.2)',
                  borderTopColor: 'var(--accent-emerald)',
                  animation: 'spin 1s linear infinite',
                  margin: '0 auto 20px auto'
                }} />
                <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
                  Synthesizing Launch Visual...
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {generationStage}
                </p>
                <div style={{ marginTop: '16px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Engine: {activeProviderLabel} ({activeModelLabel}) • Preserving Vehicle Identity
                </div>
              </div>
            ) : generatedCampaign ? (
              /* Generated Output Display */
              viewMode === 'slider' && filePreview ? (
                <ComparisonSlider
                  originalImage={filePreview}
                  generatedImage={generatedCampaign.generatedImagePath}
                  originalLabel="Base Vehicle"
                  generatedLabel="AI Campaign Visual"
                />
              ) : viewMode === 'side-by-side' && filePreview ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%', padding: '8px' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', fontWeight: 700 }}>Original Base</div>
                    <img src={filePreview} alt="Original Base" style={{ width: '100%', height: '240px', objectFit: 'contain', borderRadius: '6px', backgroundColor: '#0d1118' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--accent-emerald-light)', marginBottom: '4px', textTransform: 'uppercase', fontWeight: 700 }}>Generated Campaign</div>
                    <img src={generatedCampaign.generatedImagePath} alt="Generated Campaign" style={{ width: '100%', height: '240px', objectFit: 'contain', borderRadius: '6px', backgroundColor: '#0d1118' }} />
                  </div>
                </div>
              ) : (
                <div style={{ width: '100%', height: '100%' }}>
                  <img
                    src={generatedCampaign.generatedImagePath}
                    alt="AI Generated Vehicle Marketing"
                    style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }}
                  />
                </div>
              )
            ) : filePreview ? (
              /* Base Preview Only */
              <div style={{ position: 'relative', width: '100%', padding: '16px' }}>
                <img
                  src={filePreview}
                  alt="Base Vehicle"
                  style={{ width: '100%', maxHeight: '340px', objectFit: 'contain', borderRadius: '4px' }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: 'rgba(8, 10, 13, 0.85)',
                  padding: '8px 18px',
                  borderRadius: '20px',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  whiteSpace: 'nowrap'
                }}>
                  Base Image Ready. Click &quot;Generate Campaign Visual&quot; to run AI editing.
                </div>
              </div>
            ) : (
              /* Empty Placeholder */
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                <ImageIcon size={48} strokeWidth={1.2} style={{ marginBottom: '12px', color: 'var(--text-secondary)', opacity: 0.5 }} />
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Awaiting Vehicle Asset
                </div>
                <div style={{ fontSize: '0.8rem', marginTop: '6px', maxWidth: '300px' }}>
                  Upload a base image and choose configurations to synthesize photorealistic automotive visuals.
                </div>
              </div>
            )}
          </div>

          {/* ACTION BUTTONS & SPECIFICATIONS */}
          {generatedCampaign && (
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Action Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => handleDownload(generatedCampaign.generatedImagePath)}
                  className="btn-primary"
                  style={{ width: '100%', padding: '12px', fontSize: '0.88rem' }}
                >
                  <Download size={16} />
                  <span>Download Visual</span>
                </button>

                <button
                  type="button"
                  onClick={handleRegenerateVariation}
                  disabled={isGenerating}
                  className="btn-secondary"
                  style={{ width: '100%', padding: '12px', fontSize: '0.88rem' }}
                >
                  <RotateCcw size={16} />
                  <span>Generate Another</span>
                </button>
              </div>

              {/* Campaign Specifications Summary Card */}
              <div style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                padding: '16px',
                fontSize: '0.82rem'
              }}>
                <div style={{ fontWeight: 700, color: '#ffffff', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Campaign Specification
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', color: 'var(--text-secondary)' }}>
                  <div>Model: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.vehicleModel}</strong></div>
                  <div>Colour: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.vehicleColour}</strong></div>
                  <div>Trim: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.trimLevel}</strong></div>
                  <div>Style: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.campaignStyle}</strong></div>
                  <div style={{ gridColumn: 'span 2' }}>
                    Environment: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.backgroundEnvironment}</strong>
                  </div>
                  {generatedCampaign.generationParameters?.provider && (
                    <div>Provider: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.generationParameters.provider}</strong></div>
                  )}
                  {generatedCampaign.generationParameters?.modelId && (
                    <div>AI Model: <strong style={{ color: 'var(--accent-emerald-light)' }}>{generatedCampaign.generationParameters.modelId}</strong></div>
                  )}
                  {generatedCampaign.generationParameters?.aspectRatio && (
                    <div>Aspect Ratio: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.generationParameters.aspectRatio}</strong></div>
                  )}
                  {generatedCampaign.generationParameters?.seed != null && (
                    <div>Seed: <strong style={{ color: '#e2e8f0' }}>{generatedCampaign.generationParameters.seed}</strong></div>
                  )}
                  {generatedCampaign.generationParameters?.executionTimeSeconds != null && (
                    <div>Render Time: <strong style={{ color: 'var(--accent-emerald-light)' }}>{generatedCampaign.generationParameters.executionTimeSeconds}s</strong></div>
                  )}
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
