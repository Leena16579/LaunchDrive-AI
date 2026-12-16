import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Plus,
  Minus,
  Sparkles,
  Gauge,
  Calendar,
  DollarSign,
  Layers,
  Cpu,
  Compass,
  Eye
} from 'lucide-react';

export default function ShowroomPage() {
  const navigate = useNavigate();

  // Showroom vehicles matching Home page & reference image
  const vehicles = [
    {
      id: 'chery-e5',
      gen: 'EV PLATFORM',
      brand: 'CHERY',
      model: 'E5 Electric SUV',
      year: '2026',
      generatorModel: 'Chery E5',
      views: {
        exterior: [
          '/assets/showroom/chery_exterior_1.jpg',
          '/assets/showroom/chery_exterior_2.jpg'
        ],
        interior: '/assets/showroom/chery_interior.jpg',
        engine: '/assets/showroom/chery_engine.jpg',
        aero: '/assets/showroom/chery_aero.jpg'
      },
      viewLabels: {
        interior: 'Dual-Screen Digital Cockpit & Eco-Leather Trim',
        engine: 'Dual High-Output Electric Drive Unit & 800V Battery',
        aero: 'Active Aero Shutter Grille & Vortex Drag Diffusers'
      },
      specs: {
        status: 'Production Ready',
        substatus: 'Powertrain & Trim Calibrated',
        accel: '4.5 s',
        hp: '340 hp',
        topSpeed: '140 mph',
        daysToLaunch: '12 Days',
        costSaved: '$54,200',
        readinessPct: 96
      }
    },
    {
      id: 'audi-r8',
      gen: 'GEN 2',
      brand: 'AUDI',
      model: 'R8 V10 Plus',
      year: '2017',
      generatorModel: 'Custom Model',
      views: {
        exterior: [
          '/assets/showroom/r8_exterior_1.jpg',
          '/assets/showroom/r8_exterior_2.jpg'
        ],
        interior: '/assets/showroom/r8_interior.jpg',
        engine: '/assets/showroom/r8_engine.jpg',
        aero: '/assets/showroom/r8_aero.jpg'
      },
      viewLabels: {
        interior: 'Audi Virtual Cockpit & Nappa Alcantara Racing Seats',
        engine: '5.2L Naturally Aspirated V10 Mid-Mounted Engine',
        aero: 'Fixed Carbon Fiber Rear Spoiler & Underbody Venturi'
      },
      specs: {
        status: 'Perfect',
        substatus: 'According to Launch Specs',
        accel: '3.2 s',
        hp: '610 hp',
        topSpeed: '205 mph',
        daysToLaunch: '247 Days',
        costSaved: '$48,500',
        readinessPct: 92
      }
    },
    {
      id: 'sedan-gt',
      gen: 'NEO GT',
      brand: 'CHERY',
      model: 'Cyberpunk Hyper-Sedan',
      year: '2026',
      generatorModel: 'Sedan',
      views: {
        exterior: [
          '/assets/showroom/sedan_exterior_1.jpg',
          '/assets/showroom/sedan_exterior_2.jpg'
        ],
        interior: '/assets/showroom/sedan_interior.jpg',
        engine: '/assets/showroom/sedan_engine.jpg',
        aero: '/assets/showroom/sedan_aero.jpg'
      },
      viewLabels: {
        interior: 'Panoramic HUD Projection & Minimalist Center Console',
        engine: 'Twin-Turbocharged Performance Hybrid Powertrain',
        aero: 'Carbon Fiber Splitter & Active Ground-Effect Strakes'
      },
      specs: {
        status: 'Calibrated',
        substatus: 'Wind-Tunnel Validated 0.21 Cd',
        accel: '3.0 s',
        hp: '670 hp',
        topSpeed: '195 mph',
        daysToLaunch: '24 Days',
        costSaved: '$62,000',
        readinessPct: 98
      }
    },
    {
      id: 'monolith-suv',
      gen: 'OFF-ROAD',
      brand: 'MONOLITH',
      model: 'All-Terrain SUV',
      year: '2025',
      generatorModel: 'SUV',
      views: {
        exterior: [
          '/assets/showroom/suv_exterior_1.jpg',
          '/assets/showroom/suv_exterior_2.jpg'
        ],
        interior: '/assets/showroom/suv_interior.jpg',
        engine: '/assets/showroom/suv_engine.jpg',
        aero: '/assets/showroom/suv_aero.jpg'
      },
      viewLabels: {
        interior: 'Reinforced Rugged Cockpit & Terrain Mode Selector',
        engine: 'Quad-Motor All-Wheel Torque Vectoring Architecture',
        aero: 'Underbody Titanium Skid Plates & Heavy-Duty Dampers'
      },
      specs: {
        status: 'Battle-Tested',
        substatus: 'Arctic & Desert Highway Tuned',
        accel: '4.1 s',
        hp: '510 hp',
        topSpeed: '160 mph',
        daysToLaunch: '45 Days',
        costSaved: '$58,000',
        readinessPct: 88
      }
    }
  ];

  const [selectedVehicleIdx, setSelectedVehicleIdx] = useState(0);
  const [selectedAspect, setSelectedAspect] = useState('exterior'); // 'engine', 'exterior', 'interior', 'aero'
  const [rotationAngleIdx, setRotationAngleIdx] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentCar = vehicles[selectedVehicleIdx];

  const handleNextAngle = () => {
    setRotationAngleIdx((prev) => (prev + 1) % currentCar.views.exterior.length);
  };

  const handlePrevAngle = () => {
    setRotationAngleIdx((prev) => (prev - 1 + currentCar.views.exterior.length) % currentCar.views.exterior.length);
  };

  // Safe fallback current image
  const getDisplayImage = () => {
    if (selectedAspect === 'exterior') {
      return currentCar.views.exterior[rotationAngleIdx] || currentCar.views.exterior[0];
    }
    return currentCar.views[selectedAspect] || currentCar.views.exterior[0];
  };

  const handleLaunchCampaign = () => {
    const activeImage = getDisplayImage();
    navigate('/generate', {
      state: {
        preloadedSample: {
          imageUrl: activeImage,
          model: currentCar.generatorModel,
          name: `${currentCar.brand} ${currentCar.model}`
        }
      }
    });
  };

  return (
    <div style={{
      position: 'relative',
      minHeight: 'calc(100vh - 80px)',
      backgroundColor: '#0a0d12',
      backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(28, 36, 48, 0.5) 0%, rgba(8, 10, 14, 0.98) 75%)',
      color: '#ffffff',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '24px 32px'
    }}>
      {/* ======================================================== */}
      {/* TOP HEADER: BRAND + CENTER MODEL SELECTOR + CTA          */}
      {/* ======================================================== */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 20
      }}>
        {/* Studio Branding */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            fontSize: '1.25rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#ffffff'
          }}>
            LAUNCHDRIVE <span style={{ color: 'var(--accent-emerald)', fontSize: '0.75rem', fontWeight: 700, padding: '3px 8px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.4)', backgroundColor: 'rgba(16, 185, 129, 0.1)', marginLeft: '6px' }}>360° SHOWROOM</span>
          </div>
        </div>

        {/* Center Vehicle Switcher (Reference Audi R8 / Chery E5 / Sedan / SUV) */}
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              outline: 'none'
            }}
          >
            <div style={{
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>{currentCar.gen}</span>
              <span>•</span>
              <span style={{ color: 'var(--accent-emerald)' }}>{currentCar.brand}</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              marginTop: '2px'
            }}>
              <span>{currentCar.model}</span>
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{currentCar.year}</span>
              <ChevronDown
                size={20}
                color="var(--accent-emerald)"
                style={{
                  transform: isDropdownOpen ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease'
                }}
              />
            </div>
          </button>

          {/* Model Switcher Dropdown Menu */}
          {isDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '10px',
              backgroundColor: 'rgba(18, 22, 30, 0.96)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              padding: '8px',
              width: '320px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
              zIndex: 50
            }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', padding: '6px 10px', letterSpacing: '0.08em', fontWeight: 700 }}>
                Select Vehicle Asset:
              </div>
              {vehicles.map((car, idx) => (
                <div
                  key={car.id}
                  onClick={() => {
                    setSelectedVehicleIdx(idx);
                    setRotationAngleIdx(0);
                    setIsDropdownOpen(false);
                  }}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: selectedVehicleIdx === idx ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                    border: selectedVehicleIdx === idx ? '1px solid var(--accent-emerald)' : '1px solid transparent',
                    transition: 'all 0.15s ease',
                    marginBottom: '4px'
                  }}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff' }}>
                      {car.brand} {car.model}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {car.gen} • {car.year} • {car.specs.hp}
                    </div>
                  </div>
                  {selectedVehicleIdx === idx && (
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-emerald)', boxShadow: '0 0 8px var(--accent-emerald)' }} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right CTA to Generate Visuals */}
        <button
          type="button"
          onClick={handleLaunchCampaign}
          className="btn-primary"
          style={{ padding: '11px 22px', fontSize: '0.84rem' }}
        >
          <Sparkles size={16} />
          <span>Generate Visual</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* CENTER STAGE: CAR VIEWER + 4-TAB ASPECT SELECTOR         */}
      {/* ======================================================== */}
      <div style={{
        position: 'relative',
        width: '100%',
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '440px',
        margin: '16px 0'
      }}>
        {/* Left Side View Selector (Engine, Exterior, Interior, Under) */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 10
        }}>
          {[
            { id: 'engine', num: '0', label: 'Engine' },
            { id: 'exterior', num: 'I', label: 'Exterior' },
            { id: 'interior', num: 'II', label: 'Interior' },
            { id: 'aero', num: 'III', label: 'Under / Aero' }
          ].map((aspect) => {
            const isActive = selectedAspect === aspect.id;
            return (
              <button
                key={aspect.id}
                type="button"
                onClick={() => setSelectedAspect(aspect.id)}
                style={{
                  background: isActive ? 'rgba(16, 185, 129, 0.16)' : 'rgba(15, 20, 28, 0.75)',
                  backdropFilter: 'blur(10px)',
                  border: isActive ? '1px solid var(--accent-emerald)' : '1px solid var(--border-subtle)',
                  borderRadius: '30px',
                  padding: '10px 18px',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  fontSize: '0.85rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 0 20px rgba(16, 185, 129, 0.35)' : 'none'
                }}
              >
                <span style={{ fontSize: '0.72rem', opacity: 0.6, fontWeight: 700 }}>{aspect.num}</span>
                <span>{aspect.label}</span>
              </button>
            );
          })}
        </div>

        {/* Center Display Card with Studio Lighting */}
        <div style={{
          position: 'relative',
          width: '88%',
          maxWidth: '960px',
          height: '420px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* Subtle Ambient Radial Floor Spotlight */}
          <div style={{
            position: 'absolute',
            bottom: '15px',
            width: '85%',
            height: '50px',
            background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.18) 0%, rgba(0, 0, 0, 0) 70%)',
            borderRadius: '50%',
            filter: 'blur(18px)',
            pointerEvents: 'none'
          }} />

          {/* Image Container with Smooth Rounded Frame */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRadius: 'var(--radius-lg)',
            border: selectedAspect === 'exterior' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
            backgroundColor: selectedAspect === 'exterior' ? 'transparent' : 'rgba(12, 16, 24, 0.7)',
            backdropFilter: selectedAspect === 'exterior' ? 'none' : 'blur(12px)',
            boxShadow: selectedAspect === 'exterior' ? 'none' : '0 20px 40px rgba(0,0,0,0.6)'
          }}>
            <img
              src={getDisplayImage()}
              alt={`${currentCar.model} ${selectedAspect}`}
              onError={(e) => {
                // Guaranteed safety fallback to never show a broken image icon
                e.currentTarget.src = currentCar.views.exterior[0];
              }}
              style={{
                maxHeight: '380px',
                maxWidth: '100%',
                objectFit: 'contain',
                borderRadius: selectedAspect === 'exterior' ? '0px' : 'var(--radius-md)',
                transform: `scale(${zoomLevel})`,
                transition: 'all 0.35s ease',
                filter: selectedAspect === 'exterior'
                  ? 'drop-shadow(0 20px 30px rgba(0,0,0,0.9))'
                  : 'brightness(1.05) contrast(1.05)'
              }}
            />

            {/* View Mode Descriptive Badge for Non-Exterior Views */}
            {selectedAspect !== 'exterior' && currentCar.viewLabels[selectedAspect] && (
              <div style={{
                position: 'absolute',
                top: '16px',
                left: '20px',
                backgroundColor: 'rgba(8, 10, 14, 0.85)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '20px',
                padding: '6px 14px',
                fontSize: '0.75rem',
                color: 'var(--accent-emerald-light)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backdropFilter: 'blur(8px)'
              }}>
                <Sparkles size={13} />
                <span>{currentCar.viewLabels[selectedAspect]}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Floating Zoom Controls */}
        <div style={{
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          zIndex: 10
        }}>
          <button
            type="button"
            onClick={() => setZoomLevel((prev) => Math.min(prev + 0.15, 1.4))}
            title="Zoom In"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'rgba(21, 25, 34, 0.85)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border-subtle)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <Plus size={18} />
          </button>

          <button
            type="button"
            onClick={() => setZoomLevel((prev) => Math.max(prev - 0.15, 0.85))}
            title="Zoom Out"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'rgba(21, 25, 34, 0.85)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border-subtle)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <Minus size={18} />
          </button>

          <button
            type="button"
            onClick={() => setZoomLevel(1)}
            title="Reset Fit"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'rgba(21, 25, 34, 0.85)',
              backdropFilter: 'blur(8px)',
              border: '1px solid var(--border-subtle)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <Maximize2 size={16} />
          </button>
        </div>

        {/* 360° Rotator Gauge Bar (Only for Exterior view) */}
        {selectedAspect === 'exterior' && (
          <div style={{
            position: 'absolute',
            bottom: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            zIndex: 15
          }}>
            {/* Left Tick line */}
            <div style={{
              width: '140px',
              height: '2px',
              background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0, rgba(255,255,255,0.25) 2px, transparent 2px, transparent 6px)'
            }} />

            {/* Left Angle Button */}
            <button
              type="button"
              onClick={handlePrevAngle}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid var(--border-subtle)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronLeft size={18} />
            </button>

            {/* 360 Indicator */}
            <div style={{
              fontSize: '0.9rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              color: 'var(--accent-emerald)',
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>360°</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                [ANGLE {rotationAngleIdx + 1}/{currentCar.views.exterior.length}]
              </span>
            </div>

            {/* Right Angle Button */}
            <button
              type="button"
              onClick={handleNextAngle}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid var(--border-subtle)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronRight size={18} />
            </button>

            {/* Right Tick line */}
            <div style={{
              width: '140px',
              height: '2px',
              background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0, rgba(255,255,255,0.25) 2px, transparent 2px, transparent 6px)'
            }} />
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* BOTTOM 3 DASHBOARD TELEMETRY CARDS (EXACT CARWHISPERER)  */}
      {/* ======================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        zIndex: 20
      }}>
        {/* Card 1: Vehicle Details / Specs & Config */}
        <div style={{
          backgroundColor: 'rgba(16, 20, 28, 0.75)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Gauge size={16} color="var(--accent-emerald)" />
              <span style={{ fontSize: '0.85rem', color: '#e2e8f0', fontWeight: 600 }}>Vehicle Details</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Specs & Config</span>
            </div>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChevronRight size={14} color="var(--text-secondary)" />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#ffffff' }}>
                {currentCar.specs.status}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {currentCar.specs.substatus}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent-emerald-light)' }}>
                {currentCar.specs.accel} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>0-60 mph</span>
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                {currentCar.specs.hp}
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Campaign Readiness / Launch Schedule */}
        <div style={{
          backgroundColor: 'rgba(16, 20, 28, 0.75)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={16} color="var(--accent-emerald)" />
              <span style={{ fontSize: '0.85rem', color: '#e2e8f0', fontWeight: 600 }}>Launch Readiness</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Target Market</span>
            </div>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChevronRight size={14} color="var(--text-secondary)" />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#ffffff' }}>
                {currentCar.specs.daysToLaunch}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Global Debut Timeline
              </div>
            </div>

            {/* Circular Mini Radial Progress */}
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              border: '3px solid rgba(16, 185, 129, 0.25)',
              borderTopColor: 'var(--accent-emerald)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: 'var(--accent-emerald-light)'
            }}>
              {currentCar.specs.readinessPct}%
            </div>
          </div>
        </div>

        {/* Card 3: Production Savings (vs $50,000 Physical Shoot) */}
        <div style={{
          backgroundColor: 'rgba(16, 20, 28, 0.75)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DollarSign size={16} color="var(--accent-emerald)" />
              <span style={{ fontSize: '0.85rem', color: '#e2e8f0', fontWeight: 600 }}>Production Savings</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>vs Physical Shoot</span>
            </div>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChevronRight size={14} color="var(--text-secondary)" />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--accent-emerald-light)' }}>
                {currentCar.specs.costSaved}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Estimated Savings / Model
              </div>
            </div>

            {/* Sparkline mini bars */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '28px' }}>
              {[40, 65, 50, 85, 95, 75, 100].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: '4px',
                    height: `${h}%`,
                    backgroundColor: i === 6 ? 'var(--accent-emerald)' : 'rgba(255,255,255,0.25)',
                    borderRadius: '2px'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
