import React, { useState, useRef, useEffect } from 'react';
import { Sliders } from 'lucide-react';

export default function ComparisonSlider({
  originalImage,
  generatedImage,
  originalLabel = 'Base Vehicle',
  generatedLabel = 'AI Campaign Visual'
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [aspectRatio, setAspectRatio] = useState('16 / 10');
  const [containerWidth, setContainerWidth] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };

    updateWidth();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth > 0 && naturalHeight > 0) {
      // Clamp extreme ratios gently for clean viewport layout while preserving proportions
      const ratio = Math.max(0.65, Math.min(2.2, naturalWidth / naturalHeight));
      setAspectRatio(`${ratio.toFixed(4)} / 1`);
    }
    if (containerRef.current) {
      setContainerWidth(containerRef.current.clientWidth);
    }
  };

  const updatePositionFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e) => {
    updatePositionFromClientX(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      updatePositionFromClientX(e.touches[0].clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={(e) => updatePositionFromClientX(e.clientX)}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        maxHeight: '560px',
        overflow: 'hidden',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        userSelect: 'none',
        cursor: 'ew-resize',
        backgroundColor: '#05070a',
        touchAction: 'pan-y'
      }}
    >
      {/* Generated Image (Underneath, full view, preserving aspect ratio without cropping) */}
      <img
        src={generatedImage}
        alt={generatedLabel}
        draggable={false}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'contain'
        }}
      />

      {/* Label for Generated Image */}
      <div style={{
        position: 'absolute',
        bottom: '14px',
        right: '14px',
        backgroundColor: 'rgba(16, 185, 129, 0.9)',
        color: '#05180f',
        fontSize: '0.72rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        padding: '5px 10px',
        borderRadius: '4px',
        zIndex: 2,
        backdropFilter: 'blur(6px)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.5)'
      }}>
        {generatedLabel}
      </div>

      {/* Original Image (Clipped cleanly by slider position, identical box width) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${sliderPosition}%`,
          height: '100%',
          overflow: 'hidden',
          zIndex: 3,
          backgroundColor: '#05070a'
        }}
      >
        <img
          src={originalImage}
          alt={originalLabel}
          onLoad={handleImageLoad}
          draggable={false}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: containerWidth ? `${containerWidth}px` : '100%',
            height: '100%',
            objectFit: 'contain',
            maxWidth: 'none'
          }}
        />

        {/* Label for Original Image */}
        <div style={{
          position: 'absolute',
          bottom: '14px',
          left: '14px',
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          color: '#e2e8f0',
          fontSize: '0.72rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          padding: '5px 10px',
          borderRadius: '4px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(6px)',
          whiteSpace: 'nowrap'
        }}>
          {originalLabel}
        </div>
      </div>

      {/* Divider Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sliderPosition}%`,
          width: '2px',
          backgroundColor: '#ffffff',
          boxShadow: '0 0 10px rgba(0, 255, 136, 0.8)',
          zIndex: 4,
          transform: 'translateX(-50%)'
        }}
      >
        {/* Handle circle */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          backgroundColor: '#0a0d12',
          border: '2px solid #10b981',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(16, 185, 129, 0.6)'
        }}>
          <Sliders size={14} color="#10b981" />
        </div>
      </div>
    </div>
  );
}
