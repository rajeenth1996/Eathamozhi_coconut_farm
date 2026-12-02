'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import PatternVisualizer from '@/components/PatternVisualizer';
import { useLanguage } from '@/context/LanguageContext';

interface PlantingCalculatorProps {
  initialRate?: number;
  oldestBatchCode?: string;
}

export default function PlantingCalculator({ initialRate, oldestBatchCode }: PlantingCalculatorProps = {}) {
  const { isTamil } = useLanguage();
  const [acres, setAcres] = useState<number>(1);
  const [spacingDistance, setSpacingDistance] = useState<number>(25);
  const [spacingType, setSpacingType] = useState<'triangular' | 'square'>('triangular');
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [unitPrice, setUnitPrice] = useState<number>(initialRate ?? 150);
  const [activeBatchCode, setActiveBatchCode] = useState<string | undefined>(oldestBatchCode);

  useEffect(() => {
    if (initialRate) {
      setUnitPrice(initialRate);
      if (oldestBatchCode) setActiveBatchCode(oldestBatchCode);
      return;
    }

    fetch('/api/batches')
      .then(res => res.json())
      .then(batches => {
        if (Array.isArray(batches) && batches.length > 0) {
          const available = batches.filter((b: any) => b.isVisible !== false && (b.availableQuantity ?? 0) > 0 && b.status !== 'SOLD_OUT');
          const pool = available.length > 0 ? available : batches.filter((b: any) => b.isVisible !== false);
          pool.sort((a: any, b: any) => {
            const dateA = new Date(a.seededDate || a.harvestDate || 0).getTime();
            const dateB = new Date(b.seededDate || b.harvestDate || 0).getTime();
            return dateA - dateB;
          });
          if (pool[0]) {
            if (pool[0].price) setUnitPrice(pool[0].price);
            if (pool[0].batchCode) setActiveBatchCode(pool[0].batchCode);
          }
        }
      })
      .catch(err => console.error('Failed to load batch rate for calculator:', err));
  }, [initialRate, oldestBatchCode]);

  const [hoveredPattern, setHoveredPattern] = useState<'triangular' | 'square' | null>(null);

  const squarePerAcre = Math.round((43560 * 0.93) / (spacingDistance * spacingDistance));
  const triangularPerAcre = Math.round(squarePerAcre * 1.08);

  const treesPerAcre = spacingType === 'triangular' ? triangularPerAcre : squarePerAcre;
  const totalTrees = Math.round(acres * treesPerAcre);
  const totalCost = totalTrees * unitPrice;
  const pitSize = spacingDistance <= 22 ? '2.5 ft × 2.5 ft × 2.5 ft' : '3 ft × 3 ft × 3 ft';

  return (
    <div className="card-botanical overflow-hidden bg-white p-4 p-md-5" style={{ boxShadow: 'var(--shadow-md)' }}>
      <div className="row g-4 g-lg-5 align-items-center">
        
        {/* Left Column: Input Controls & Interactive Diagram */}
        <div className="col-lg-6">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="badge-farm-pill">
              <i className="bi bi-calculator"></i> {isTamil ? 'தோட்ட திட்டமிடல் கால்குலேட்டர்' : 'FARM PLANNING UTILITY'}
            </span>
          </div>

          <h3 className="fw-bold text-dark mb-2 font-heading">
            {isTamil ? 'தென்னந்தோப்பு திட்டமிடல் கணக்கீடு' : 'Coconut Grove Planning Calculator'}
          </h3>
          <p className="text-secondary small mb-4">
            {isTamil 
              ? 'உங்கள் நிலப்பரப்பிற்கு தேவையான தென்னங்கன்றுகளின் துல்லியமான எண்ணிக்கை, இடைவெளி, குழி அளவு மற்றும் மதிப்பீட்டை கணக்கிடுங்கள்.' 
              : 'Calculate exact sapling quantity, plantation spacing, pit size, and estimated cost for your agricultural land.'}
          </p>

          {/* 1. Acreage Slider & Input */}
          <div className="mb-3 p-3 rounded-4 border" style={{ background: '#faf9f5' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="fw-bold text-dark small">
                {isTamil ? '1. உங்கள் நிலப்பரப்பு (ஏக்கர்):' : '1. Your Land Area (Acres):'}
              </label>
              <div className="input-group input-group-sm" style={{ maxWidth: '145px' }}>
                <input 
                  type="number" 
                  step="0.5" 
                  min="0.5" 
                  max="50" 
                  value={acres} 
                  onChange={(e) => setAcres(Math.max(0.5, parseFloat(e.target.value) || 0.5))}
                  className="form-control text-center fw-bold tabular-nums"
                />
                <span className="input-group-text small bg-white fw-semibold">
                  {isTamil ? 'ஏக்கர்' : `Acre${acres > 1 ? 's' : ''}`}
                </span>
              </div>
            </div>

            <input 
              type="range" 
              className="form-range custom-range" 
              min="0.5" 
              max="10" 
              step="0.5" 
              value={acres}
              onChange={(e) => setAcres(parseFloat(e.target.value))}
            />
            <div className="d-flex justify-content-between text-muted extra-small tabular-nums">
              <span>0.5 Acre</span>
              <span>2.5 Acres</span>
              <span>5 Acres</span>
              <span>10 Acres</span>
            </div>
          </div>

          {/* 2. Planting Distance (Spacing in Feet) - Minimum 20 ft */}
          <div className="mb-3 p-3 rounded-4 border" style={{ background: '#faf9f5' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div>
                <label className="fw-bold text-dark small mb-0 d-flex align-items-center gap-1">
                  <i className="bi bi-rulers text-success"></i> 2. Spacing Distance Between Palms:
                </label>
                <small className="text-muted extra-small d-block">Minimum distance allowed: 20 ft</small>
              </div>
              <div className="input-group input-group-sm" style={{ maxWidth: '115px' }}>
                <input 
                  type="number" 
                  min={20} 
                  max={35} 
                  step={1} 
                  value={spacingDistance} 
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (!isNaN(val)) {
                      setSpacingDistance(Math.max(20, Math.min(35, val)));
                    }
                  }}
                  className="form-control text-center fw-bold tabular-nums"
                />
                <span className="input-group-text small bg-white fw-bold">ft</span>
              </div>
            </div>

            <input 
              type="range" 
              className="form-range custom-range" 
              min={20} 
              max={35} 
              step={1} 
              value={spacingDistance}
              onChange={(e) => setSpacingDistance(parseInt(e.target.value))}
            />

            {/* Quick Preset Buttons */}
            <div className="d-flex flex-wrap gap-1 mt-2 mb-2">
              {[
                { label: '20 ft (Max Density)', val: 20 },
                { label: '22 ft (Compact)', val: 22 },
                { label: '25 ft (Standard)', val: 25 },
                { label: '28 ft (Wide)', val: 28 },
                { label: '30 ft (Intercrop)', val: 30 }
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setSpacingDistance(preset.val)}
                  className={`btn extra-small px-2 py-1 rounded-pill transition-all ${
                    spacingDistance === preset.val
                      ? 'btn-success fw-bold text-white shadow-sm'
                      : 'btn-outline-secondary bg-white'
                  }`}
                  style={{ fontSize: '0.72rem' }}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Spacing Agronomy Guidance Cue */}
            <div className="extra-small text-secondary pt-2 mt-2 border-top">
              {spacingDistance === 20 ? (
                <span className="text-warning-emphasis">
                  <i className="bi bi-exclamation-circle-fill text-warning me-1"></i>
                  <strong>20 ft (Minimum Limit):</strong> High-density layout gives maximum tree count (~{treesPerAcre} palms/acre). Requires diligent canopy pruning and fertile soil.
                </span>
              ) : spacingDistance < 25 ? (
                <span>
                  <i className="bi bi-info-circle-fill text-info me-1"></i>
                  <strong>{spacingDistance} ft (Compact):</strong> Allows ~{treesPerAcre} palms/acre. Provides higher sapling density than standard.
                </span>
              ) : spacingDistance === 25 ? (
                <span className="text-success">
                  <i className="bi bi-check-circle-fill text-success me-1"></i>
                  <strong>25 ft (Scientifically Recommended):</strong> Optimal sunlight capture and lifelong crown expansion for GI Eathamozhi Tall.
                </span>
              ) : (
                <span>
                  <i className="bi bi-flower1 text-success me-1"></i>
                  <strong>{spacingDistance} ft (Spacious):</strong> Generates wide multi-cropping corridors for intercropping banana, black pepper, cocoa, or vanilla.
                </span>
              )}
            </div>
          </div>

          {/* 3. Spacing Pattern Selection Buttons */}
          <div className="mb-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="fw-bold text-dark small mb-0">3. Planting Pattern ({spacingDistance} ft Distance):</label>
              <button 
                type="button" 
                className="btn btn-link text-success p-0 extra-small fw-bold text-decoration-none hover-underline"
                onClick={() => setShowComparisonModal(!showComparisonModal)}
              >
                <i className="bi bi-arrows-angle-expand me-1"></i>
                {showComparisonModal ? 'Hide Visual Comparison' : 'Compare Patterns Side-by-Side'}
              </button>
            </div>

            <div className="d-flex gap-2 mb-2">
              <button 
                type="button" 
                onClick={() => setSpacingType('triangular')}
                onMouseEnter={() => setHoveredPattern('triangular')}
                onMouseLeave={() => setHoveredPattern(null)}
                className={`btn btn-sm px-3 py-2 rounded-3 flex-fill text-start transition-all position-relative ${
                  spacingType === 'triangular' 
                    ? 'btn-success fw-bold shadow-sm' 
                    : 'btn-outline-secondary bg-white'
                }`}
              >
                <div className="d-flex justify-content-between align-items-center gap-1">
                  <span><i className="bi bi-triangle-fill me-1 small"></i> Triangular Pattern</span>
                  <span className="badge bg-warning text-dark extra-small">+15% Yield</span>
                </div>
                <small className="d-block extra-small opacity-75 tabular-nums">~{triangularPerAcre} palms/acre &bull; Hover for diagram</small>
              </button>

              <button 
                type="button" 
                onClick={() => setSpacingType('square')}
                onMouseEnter={() => setHoveredPattern('square')}
                onMouseLeave={() => setHoveredPattern(null)}
                className={`btn btn-sm px-3 py-2 rounded-3 flex-fill text-start transition-all position-relative ${
                  spacingType === 'square' 
                    ? 'btn-success fw-bold shadow-sm' 
                    : 'btn-outline-secondary bg-white'
                }`}
              >
                <div className="d-flex justify-content-between align-items-center gap-1">
                  <span><i className="bi bi-square-fill me-1 small"></i> Square Pattern</span>
                  <span className="badge bg-light text-dark extra-small">Grid</span>
                </div>
                <small className="d-block extra-small opacity-75 tabular-nums">~{squarePerAcre} palms/acre &bull; Hover for diagram</small>
              </button>
            </div>

            {/* Pattern Visual Diagram - Revealed on Hover Only */}
            {hoveredPattern ? (
              <div 
                className="border rounded-3 p-3 bg-light shadow-sm animate-fade-in"
                onMouseEnter={() => setHoveredPattern(hoveredPattern)}
                onMouseLeave={() => setHoveredPattern(null)}
              >
                <div className="d-flex justify-content-between align-items-center mb-2 px-1">
                  <small className="fw-bold text-dark extra-small text-uppercase d-flex align-items-center gap-1">
                    <i className="bi bi-eye-fill text-success"></i> Visual Preview: {hoveredPattern === 'triangular' ? `Triangular Layout (${spacingDistance} ft)` : `Square Layout (${spacingDistance} ft)`}
                  </small>
                  <span className="badge bg-success-subtle text-success border border-success extra-small">
                    {hoveredPattern === 'triangular' ? `Staggered Quincunx (${spacingDistance} ft)` : `Orthogonal 90° Grid (${spacingDistance} ft)`}
                  </span>
                </div>

                <PatternVisualizer 
                  selectedPattern={hoveredPattern} 
                  spacingDistance={spacingDistance}
                  onSelectPattern={(p) => {
                    setSpacingType(p);
                    setHoveredPattern(p);
                  }} 
                />
              </div>
            ) : (
              <div className="rounded-3 p-2 px-3 d-flex align-items-center justify-content-between text-muted" style={{ background: '#faf9f5', border: '1px dashed rgba(6,56,39,0.2)' }}>
                <div className="d-flex align-items-center gap-2">
                  <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 rounded-circle p-1">
                    <i className="bi bi-cursor-fill extra-small"></i>
                  </span>
                  <span className="extra-small text-secondary">
                    Hover over <strong>Triangular</strong> or <strong>Square</strong> above to preview field geometry
                  </span>
                </div>
                <span className="badge bg-white text-muted border extra-small d-none d-sm-inline-block">Interactive preview</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Dynamic Output Card */}
        <div className="col-lg-6">
          <div
            className="p-4 p-md-4 rounded-4 text-white position-relative overflow-hidden"
            style={{
              background: 'radial-gradient(ellipse 90% 70% at 85% 0%, rgba(16, 185, 129, 0.24) 0%, transparent 65%), linear-gradient(145deg, #032217 0%, #063b28 100%)',
              border: '1px solid rgba(52, 211, 153, 0.25)',
              boxShadow: '0 20px 44px -12px rgba(2, 31, 21, 0.35)'
            }}
          >
            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
              <div>
                <span className="badge rounded-pill mb-2 fw-bold" style={{ background: 'rgba(251, 191, 36, 0.16)', color: '#fcd34d', border: '1px solid rgba(251, 191, 36, 0.38)', fontSize: '0.7rem', letterSpacing: '0.06em' }}>
                  RECOMMENDED PLAN
                </span>
                <h4 className="fw-bold mb-0 text-white font-heading tabular-nums">{acres} Acre Plantation Plan</h4>
                <small className="text-light opacity-75 extra-small">
                  {spacingDistance} ft spacing &bull; {spacingType === 'triangular' ? 'Triangular (Staggered)' : 'Square (Grid)'} pattern
                </small>
              </div>
              <span className="badge rounded-pill px-3 py-1 extra-small fw-semibold" style={{ background: 'rgba(16, 185, 129, 0.18)', color: '#6ee7b7', border: '1px solid rgba(52, 211, 153, 0.35)' }}>
                GI Eathamozhi Tall
              </span>
            </div>

            <div className="row g-3 py-3 border-top border-bottom border-white border-opacity-10 my-3">
              <div className="col-6">
                <div className="p-3 rounded-3 h-100" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <small className="text-light opacity-75 d-block extra-small text-uppercase">
                    {isTamil ? 'தேவையான கன்றுகள்' : 'Saplings Required'}
                  </small>
                  <span className="display-6 fw-bold text-gradient-emerald tabular-nums">{totalTrees}</span>
                  <small className="d-block text-light opacity-75 extra-small tabular-nums">
                    {isTamil ? `கன்றுகள் (~${treesPerAcre}/ஏக்கர் @ ${spacingDistance} அடி)` : `palms (~${treesPerAcre}/acre @ ${spacingDistance} ft)`}
                  </small>
                </div>
              </div>

              <div className="col-6">
                <div className="p-3 rounded-3 h-100" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <small className="text-light opacity-75 d-block extra-small text-uppercase">
                    {isTamil ? 'தோராய மதிப்பு' : 'Estimated Value'}
                  </small>
                  <span className="display-6 fw-bold text-warning tabular-nums">₹{totalCost.toLocaleString('en-IN')}</span>
                  <small className="d-block text-light opacity-75 extra-small tabular-nums">
                    {isTamil ? `@ ₹${unitPrice} / கன்று` : `@ ₹${unitPrice} / sapling`}
                  </small>
                </div>
              </div>

              <div className="col-6">
                <div className="p-2 px-3 rounded-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <small className="text-light opacity-70 d-block extra-small text-uppercase">
                    {isTamil ? 'குழி அளவு' : 'Pit Dimensions'}
                  </small>
                  <span className="fw-bold text-light small tabular-nums">{pitSize}</span>
                </div>
              </div>

              <div className="col-6">
                <div className="p-2 px-3 rounded-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <small className="text-light opacity-70 d-block extra-small text-uppercase">
                    {isTamil ? 'நடவு இடைவெளி' : 'Planting Spacing'}
                  </small>
                  <span className="fw-bold text-light small tabular-nums">{spacingDistance} ft × {spacingDistance} ft</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-3 mb-3 small text-light opacity-90" style={{ background: 'rgba(0, 0, 0, 0.22)', border: '1px solid rgba(52, 211, 153, 0.2)' }}>
              <i className="bi bi-info-circle-fill text-warning me-2"></i>
              {spacingType === 'triangular' ? (
                <span><strong>{isTamil ? 'முக்கோண நடவு நன்மை' : 'Triangular Benefit'} ({spacingDistance} {isTamil ? 'அடி' : 'ft'}):</strong> {isTamil ? `வரிசைகள் ${(spacingDistance / 2).toFixed(1)} அடி இடைவெளியில் சீராக அமைவதால் அனைத்து கன்றுகளுக்கும் முழு சூரிய ஒளி கிடைக்கிறது.` : `Alternating rows staggered by ${(spacingDistance / 2).toFixed(1)} ft gives equal ${spacingDistance} ft canopy spread between all adjacent palms with zero light obstruction.`}</span>
              ) : (
                <span><strong>{isTamil ? 'சதுர நடவு நன்மை' : 'Square Benefit'} ({spacingDistance} {isTamil ? 'அடி' : 'ft'}):</strong> {isTamil ? `நேரான வரிசைகள் டிராக்டர் உழவு மற்றும் ஊடுபயிர் சாகுபடிக்கு எளிதான பாதைகளை அமைக்கிறது.` : `Aligned ${spacingDistance} ft grid creates straight perpendicular lanes for easier tractor operation and intercrop cultivation.`}</span>
              )}
            </div>

            <div className="d-flex flex-wrap gap-2 pt-1">
              <Link 
                href={activeBatchCode ? `/book/${activeBatchCode}?qty=${totalTrees}` : `/batches`} 
                className="btn-gold flex-fill text-decoration-none py-2 text-center"
              >
                <i className="bi bi-cart-check-fill"></i> {isTamil ? `இப்போதே ${totalTrees} கன்றுகள் முன்பதிவு செய்க` : `Book ${totalTrees} Saplings Now`}
              </Link>
              <a 
                href={`https://wa.me/919486880641?text=Hello%20Eathamozhi%20Farm,%20I%20am%20planning%20a%20${acres}%20acre%20coconut%20plantation%20using%20the%20${spacingType}%20pattern%20with%20${spacingDistance}%20ft%20spacing%20(${totalTrees}%20saplings%20@%20₹${unitPrice}%20each,%20est.%20₹${totalCost.toLocaleString('en-IN')}).%20Please%20guide%20me.`}
                target="_blank"
                rel="noreferrer"
                className="btn-glass py-2 px-3 text-nowrap text-decoration-none"
              >
                <i className="bi bi-whatsapp text-success"></i> {isTamil ? 'விவசாய ஆலோசனை' : 'Farm Advice'}
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Expandable Side-by-Side Visual Comparison Tray */}
      {showComparisonModal && (
        <div className="mt-4 pt-4 border-top animate-fade-in">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div>
              <span className="badge-farm-pill mb-1">FIELD GEOMETRY COMPARISON</span>
              <h4 className="fw-bold text-dark mb-0 font-heading">Visual Comparison: Triangular vs Square Pattern ({spacingDistance} ft Spacing)</h4>
            </div>
            <button 
              type="button" 
              className="btn btn-sm btn-outline-secondary rounded-pill px-3" 
              onClick={() => setShowComparisonModal(false)}
            >
              ✕ Close Comparison
            </button>
          </div>

          <PatternVisualizer 
            selectedPattern={spacingType} 
            spacingDistance={spacingDistance}
            onSelectPattern={(p) => setSpacingType(p)} 
            showComparison={true} 
          />
        </div>
      )}
    </div>
  );
}
