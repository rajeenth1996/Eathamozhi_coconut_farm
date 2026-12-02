'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import ImageCarousel from '@/components/ImageCarousel';
import { getSaplingMetrics } from '@/lib/metrics';
import { useLanguage } from '@/context/LanguageContext';

interface LiveStockTerminalProps {
  initialBatch?: any;
  initialBatches?: any[];
}

export default function LiveStockTerminal({ initialBatch, initialBatches = [] }: LiveStockTerminalProps) {
  const { isTamil } = useLanguage();
  const [batches, setBatches] = useState<any[]>(initialBatches);
  const [selectedBatchCode, setSelectedBatchCode] = useState<string>(initialBatch?.batchCode || '');
  const [loading, setLoading] = useState<boolean>(false);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  const lastRecordedRef = useRef<{ [code: string]: number }>({});
  const wasHiddenRef = useRef<boolean>(false);
  const prevBatchCodeRef = useRef<string | null>(null);

  const syncBatches = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/batches', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const visibleOnly = data.filter((b: any) => b.isVisible !== false);
          setBatches(visibleOnly);
          setLastSynced(new Date());
          if (!selectedBatchCode || !visibleOnly.find((b: any) => b.batchCode === selectedBatchCode)) {
            const ready = visibleOnly.find((b: any) => b.availableQuantity > 0 && b.status !== 'COMING_SOON') || visibleOnly[0];
            setSelectedBatchCode(ready?.batchCode || '');
          }
        }
      }
    } catch (err) {
      console.warn('Live stock terminal background sync error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncBatches();
    const handleFocus = () => syncBatches();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const currentBatch = 
    batches.find(b => b.batchCode === selectedBatchCode) || 
    batches.find(b => b.availableQuantity > 0 && b.status !== 'COMING_SOON') || 
    initialBatch || 
    batches[0];

  const recordBatchView = useCallback(async (batchCode: string) => {
    if (!batchCode) return;
    const now = Date.now();
    const lastTime = lastRecordedRef.current[batchCode] || 0;
    if (now - lastTime < 3000) return;
    lastRecordedRef.current[batchCode] = now;

    try {
      let vid = '';
      if (typeof window !== 'undefined') {
        vid = sessionStorage.getItem('coconut_farmer_sess_vid') || '';
        if (!vid) {
          vid = 'v_' + Math.random().toString(36).substring(2, 10) + '_' + Date.now();
          sessionStorage.setItem('coconut_farmer_sess_vid', vid);
        }
      }

      const res = await fetch(`/api/batches/${encodeURIComponent(batchCode)}/view`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId: vid || 'terminal-viewer' })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.viewsCount === 'number') {
          setBatches(prev => prev.map(b => b.batchCode === batchCode ? { ...b, viewsCount: data.viewsCount } : b));
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (currentBatch?.batchCode && prevBatchCodeRef.current !== currentBatch.batchCode) {
      prevBatchCodeRef.current = currentBatch.batchCode;
      recordBatchView(currentBatch.batchCode);
    }
  }, [currentBatch?.batchCode, recordBatchView]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        wasHiddenRef.current = true;
      } else if (document.visibilityState === 'visible' && wasHiddenRef.current) {
        wasHiddenRef.current = false;
        if (currentBatch?.batchCode) {
          delete lastRecordedRef.current[currentBatch.batchCode];
          recordBatchView(currentBatch.batchCode);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [currentBatch?.batchCode, recordBatchView]);

  const availableBatches = batches.filter(b => b.availableQuantity > 0);

  const totalQty = currentBatch?.totalQuantity || 0;
  const adj = currentBatch?.inventoryAdjustments || 0;
  const netProduced = totalQty + adj;
  const bookedQty = currentBatch?.bookedQuantity || 0;
  const availQty = currentBatch?.availableQuantity || 0;
  const bookedPct = netProduced > 0 ? Number(((bookedQty / netProduced) * 100).toFixed(1)) : 0;

  if (!currentBatch) {
    return (
      <section className="py-5 surface-ivory position-relative">
        <div className="container">
          <div 
            className="card-botanical overflow-hidden position-relative p-5 text-center bg-white"
            style={{ marginTop: '-2.5rem', zIndex: 10 }}
          >
            <div className="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
              <i className="bi bi-box-seam fs-2"></i>
            </div>
            <h4 className="fw-bold text-dark">Live Stock Terminal</h4>
            <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '520px' }}>
              No active sapling batches listed at this moment. New seednut batches will be updated directly by farm admin.
            </p>
            <a href="https://wa.me/919486880641?text=Hello%20Eathamozhi%20Farm,%20when%20will%20the%20next%20sapling%20batch%20be%20available?" target="_blank" rel="noreferrer" className="btn-emerald text-decoration-none">
              <i className="bi bi-whatsapp"></i> Inquire via WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5 surface-ivory position-relative">
      <div className="container">
        <div 
          className="rounded-4 overflow-hidden position-relative bg-white"
          style={{
            marginTop: '-2.5rem',
            zIndex: 10,
            border: '1px solid #e4e0d5',
            boxShadow: '0 20px 48px -12px rgba(2, 31, 21, 0.15)'
          }}
        >
          {/* Terminal Header */}
          <div
            className="py-3 px-4 d-flex flex-wrap justify-content-between align-items-center gap-3"
            style={{
              background: 'linear-gradient(135deg, #032217 0%, #063827 100%)',
              borderBottom: '1px solid rgba(52, 211, 153, 0.2)'
            }}
          >
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <span className="pulse-indicator"></span>
              <span className="fw-bold text-uppercase tracking-wider" style={{ color: '#fcd34d', fontSize: '0.75rem' }}>
                {isTamil ? 'நேரடி நாற்றுப்பண்ணை இருப்பு' : 'LIVE STOCK TERMINAL'}
              </span>
              <span className="text-white opacity-50 d-none d-sm-inline">&bull;</span>
              <span className="text-light opacity-90 small d-none d-sm-inline">
                {isTamil ? 'உடனடி முன்பதிவு & நேரடி விநியோகம்' : 'Ready for Immediate Booking & Dispatch'}
              </span>
              {loading && (
                <span className="spinner-border spinner-border-sm text-success" role="status" title="Syncing live farm stock..."></span>
              )}
            </div>

            {/* Batch Selector / Indicator */}
            <div className="d-flex align-items-center gap-2 flex-wrap">
              {availableBatches.length > 1 && (
                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="terminal-batch-select" className="text-light opacity-75 extra-small fw-semibold d-none d-md-inline">
                    {isTamil ? 'தொகுதி தேர்வு:' : 'Switch Batch:'}
                  </label>
                  <select
                    id="terminal-batch-select"
                    value={currentBatch?.batchCode || ''}
                    onChange={(e) => setSelectedBatchCode(e.target.value)}
                    className="form-select form-select-sm text-light py-1 px-3 extra-small rounded-pill fw-semibold"
                    style={{
                      maxWidth: '215px',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      borderColor: 'rgba(52, 211, 153, 0.35)'
                    }}
                  >
                    {availableBatches.map(b => (
                      <option key={b.batchCode} value={b.batchCode} className="text-dark bg-white">
                        {b.name || b.batchCode} ({b.availableQuantity} {isTamil ? 'மீதம்' : 'left'})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <span
                className="badge rounded-pill font-monospace fw-bold px-3 py-2"
                style={{ background: '#ffffff', color: '#053827' }}
              >
                {currentBatch?.batchCode}
              </span>
            </div>
          </div>

          <div className="card-body p-4 p-lg-5">
            <div className="row align-items-center g-4 g-lg-5">
              
              {/* Photo Carousel Preview */}
              <div className="col-lg-5">
                <div className="rounded-4 overflow-hidden shadow-sm bg-light position-relative w-100 border" style={{ height: '350px' }}>
                  <ImageCarousel 
                    images={currentBatch?.images || []} 
                    title={currentBatch?.name || 'Featured Batch'} 
                    subtitle={currentBatch ? `${currentBatch.name} • Batch ID: ${currentBatch.batchCode} • ₹${currentBatch.price} / sapling` : undefined}
                    carouselId={`home-featured-${currentBatch?.batchCode || 'batch'}`} 
                    height="350px"
                    showThumbnails={false}
                    objectFit="cover"
                  />
                </div>
                <div className="d-flex justify-content-between align-items-center mt-2 px-1">
                  <span className="extra-small text-muted fw-semibold d-inline-flex align-items-center gap-1">
                    <i className="bi bi-camera-fill text-success"></i> {isTamil ? 'உண்மையான நாற்றுப் புகைப்படங்கள்' : 'Unedited Nursery Photos'}
                  </span>
                  <span className="extra-small text-muted fw-semibold tabular-nums">
                    <i className="bi bi-eye-fill text-danger me-1"></i> {currentBatch?.viewsCount ?? 0} {isTamil ? 'விவசாயிகள் பார்த்துள்ளனர்' : 'farmers viewed'}
                  </span>
                </div>
              </div>

              {/* Stock Numbers & Live Math */}
              <div className="col-lg-7">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
                  <div>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-2 text-muted extra-small">
                      <span className="fw-semibold text-dark">
                        <i className="bi bi-calendar3 text-success me-1"></i>
                        {isTamil ? 'வயது' : 'Age'}: {currentBatch?.age || getSaplingMetrics(currentBatch?.seededDate).age}
                      </span>
                      <span>&bull;</span>
                      <span className="fw-semibold text-dark">
                        <i className="bi bi-rulers text-success me-1"></i>
                        {isTamil ? 'உயரம்' : 'Height'}: {currentBatch?.height || getSaplingMetrics(currentBatch?.seededDate).height}
                      </span>
                    </div>
                    <h3 className="fw-bold text-dark mb-1 font-heading">{currentBatch?.name}</h3>
                    <p className="text-muted small mb-0">
                      {(() => {
                        const treeCodes = (currentBatch?.parentPalmCodes && currentBatch.parentPalmCodes.length > 0)
                          ? currentBatch.parentPalmCodes
                          : (currentBatch?.parentPalmCode ? [currentBatch.parentPalmCode] : []);
                        return (
                          <>
                            <i className="bi bi-tree-fill text-success me-1"></i>
                            {isTamil ? 'தாய் மரம்' : `Mother ${treeCodes.length > 1 ? 'Trees' : 'Tree'}`}:{' '}
                            {(treeCodes as string[]).map((c: string, i: number) => (
                              <span key={c}>
                                <Link href={`/parent-palm/${c}`} className="text-success fw-bold text-decoration-none hover-underline">
                                  {c} <i className="bi bi-arrow-up-right-square extra-small"></i>
                                </Link>
                                {i < treeCodes.length - 1 ? ', ' : ''}
                              </span>
                            ))}
                          </>
                        );
                      })()}
                    </p>
                  </div>
                  <div className="text-end">
                    <span className="fs-2 fw-extrabold text-success tabular-nums lh-1 d-block">₹{currentBatch?.price}</span>
                    <small className="text-muted extra-small fw-semibold">{isTamil ? 'ஒரு கன்று' : 'per sapling'}</small>
                  </div>
                </div>

                {/* Stock Stats Grid */}
                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <div className="stat-tile text-center h-100">
                      <small className="text-muted d-block extra-small text-uppercase fw-bold">
                        {isTamil ? 'மொத்த உற்பத்தி' : 'Net Stock'}
                      </small>
                      <span className="fs-4 fw-extrabold text-dark tabular-nums">{netProduced}</span>
                      {adj !== 0 && (
                        <small className="text-muted extra-small d-block text-nowrap">({adj > 0 ? `+${adj}` : adj} audit)</small>
                      )}
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-tile text-center h-100" style={{ background: '#f4f7fb' }}>
                      <small className="text-muted d-block extra-small text-uppercase fw-bold">
                        {isTamil ? 'முன்பதிவானவை' : 'Booked / Sold'}
                      </small>
                      <span className="fs-4 fw-extrabold text-primary tabular-nums">{bookedQty}</span>
                      <small className="text-muted extra-small d-block">{isTamil ? 'உறுதியானது' : 'confirmed'}</small>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-tile text-center h-100" style={{ background: '#eefaf4', borderColor: 'rgba(10, 110, 78, 0.22)' }}>
                      <small className="text-success d-block extra-small text-uppercase fw-bold">
                        {isTamil ? 'தற்போது இருப்பு' : 'Available Now'}
                      </small>
                      <span className="fs-4 fw-extrabold text-success tabular-nums">{availQty}</span>
                      <small className="text-success extra-small d-block fw-semibold">{isTamil ? 'தயார்' : 'ready'}</small>
                    </div>
                  </div>
                </div>

                {/* Booking Progress Bar */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between small fw-bold mb-1">
                    <span className="text-secondary">{isTamil ? 'தொகுதி முன்பதிவு முன்னேற்றம்' : 'Batch Booking Progress'}</span>
                    <span className="text-success tabular-nums">{bookedPct}% {isTamil ? 'முன்பதிவு' : 'Booked'} ({availQty} {isTamil ? 'கன்றுகள் மீதம்' : 'saplings left'})</span>
                  </div>
                  <div className="progress" style={{ height: '8px', borderRadius: '9999px', backgroundColor: '#e5e7eb' }}>
                    <div 
                      className="progress-bar" 
                      role="progressbar" 
                      style={{
                        width: `${bookedPct}%`,
                        background: 'linear-gradient(90deg, #0a6e4e 0%, #10b981 100%)',
                        borderRadius: '9999px',
                        transition: 'width 0.5s ease'
                      }}
                      aria-valuenow={bookedPct} 
                      aria-valuemin={0} 
                      aria-valuemax={100}
                    ></div>
                  </div>
                </div>

                {/* Dispatch & Booking Actions */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-3 border-top">
                  <div className="d-flex align-items-center text-muted small">
                    <span className="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center me-2 flex-shrink-0" style={{ width: '32px', height: '32px' }}>
                      <i className="bi bi-truck"></i>
                    </span>
                    <span>{isTamil ? 'ஆர்டர் உறுதிசெய்த 24-48 மணிநேரத்திற்குள் பாதுகாப்பான பார்சலில் அனுப்பப்படும்' : 'Dispatched securely within 24-48 hours of confirmation'}</span>
                  </div>

                  <div className="d-flex gap-2">
                    <Link href={`/batches/${currentBatch?.batchCode}`} className="btn btn-outline-secondary px-3 py-2 rounded-3 fw-semibold">
                      {isTamil ? 'மர பாரம்பரியம்' : 'View Pedigree'}
                    </Link>
                    <Link href={`/book/${currentBatch?.batchCode}`} className="btn-emerald text-decoration-none px-4 py-2 rounded-3 fs-6">
                      <i className="bi bi-cart-check-fill"></i> {isTamil ? 'இப்போதே முன்பதிவு செய்க' : 'Book Now'}
                    </Link>
                  </div>
                </div>

                <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 pt-2 text-muted extra-small border-top border-light gap-2">
                  <span>
                    <i className="bi bi-arrow-repeat text-success me-1"></i>
                    {isTamil ? 'நேரடி ஒத்திசைவு' : 'Synced'}: {lastSynced ? lastSynced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : (isTamil ? 'நேரடி' : 'Live')}
                  </span>
                  <span className="tabular-nums">
                    {isTamil ? 'நிலை:' : 'Status:'} <strong className="text-dark">{currentBatch?.status || 'AVAILABLE'}</strong> &bull; {isTamil ? 'அனைத்து தொகுப்பு மொத்த இருப்பு:' : 'Total Available across all batches:'} <strong className="text-success">{batches.reduce((acc, b) => acc + (b.availableQuantity || 0), 0)}</strong>
                  </span>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
