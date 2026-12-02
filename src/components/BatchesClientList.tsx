'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import ImageCarousel from '@/components/ImageCarousel';
import { getSaplingMetrics } from '@/lib/metrics';
import { useLanguage } from '@/context/LanguageContext';

interface BatchesClientListProps {
  initialBatches: any[];
}

export default function BatchesClientList({ initialBatches }: BatchesClientListProps) {
  const { isTamil } = useLanguage();
  const [batches, setBatches] = useState<any[]>(initialBatches);
  const [filter, setFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'available_desc' | 'price_asc' | 'price_desc'>('default');

  useEffect(() => {
    fetch('/api/batches')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setBatches(data.filter((b: any) => b.isVisible !== false));
        }
      })
      .catch(() => {});
  }, []);

  const filteredBatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = batches.filter(b => {
      if (filter !== 'ALL' && b.status !== filter) return false;
      if (!q) return true;
      const treeCodes = (b.parentPalmCodes && b.parentPalmCodes.length > 0 ? b.parentPalmCodes : [b.parentPalmCode]).join(' ').toLowerCase();
      return (
        (b.name || '').toLowerCase().includes(q) ||
        (b.batchCode || '').toLowerCase().includes(q) ||
        (b.primaryFarmCode || '').toLowerCase().includes(q) ||
        treeCodes.includes(q)
      );
    });

    if (sortBy === 'available_desc') {
      return [...list].sort((a, b) => (b.availableQuantity || 0) - (a.availableQuantity || 0));
    }
    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    return list;
  }, [batches, filter, searchQuery, sortBy]);

  const getStatusCount = (status: string) => {
    if (status === 'ALL') return batches.length;
    return batches.filter(b => b.status === status).length;
  };

  return (
    <>
      {/* Filter, Search & Sort Toolbar */}
      <div className="card-botanical p-3 p-md-4 mb-4 bg-white">
        <div className="row g-3 align-items-center mb-3">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 text-success">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0 ps-0"
                placeholder={isTamil ? 'தொகுதி எண், பெயர் அல்லது தாய் மர குறியீடு தேடுக...' : 'Search by Batch ID, name, Farm ID, or Mother Tree code...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white text-muted small">
                <i className="bi bi-arrow-down-up me-1"></i> {isTamil ? 'வரிசை' : 'Sort'}
              </span>
              <select
                className="form-select fw-semibold text-dark"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort batches"
              >
                <option value="default">{isTamil ? 'முன்னிருப்பு' : 'Featured Order'}</option>
                <option value="available_desc">{isTamil ? 'அதிக இருப்பு முதலில்' : 'Highest Stock First'}</option>
                <option value="price_asc">{isTamil ? 'விலை: குறைவு முதல்' : 'Price: Low to High'}</option>
                <option value="price_desc">{isTamil ? 'விலை: அதிகம் முதல்' : 'Price: High to Low'}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Status Filter Bar */}
        <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-2">
          {[
            { id: 'ALL', label: isTamil ? 'அனைத்து தொகுப்புகள்' : 'All Batches', cls: 'btn-dark' },
            { id: 'AVAILABLE', label: isTamil ? 'கிடைக்கும் நாற்றுகள்' : 'Available Now', cls: 'btn-success' },
            { id: 'LIMITED', label: isTamil ? 'குறைந்த இருப்பு' : 'Limited Stock', cls: 'btn-warning' },
            { id: 'COMING_SOON', label: isTamil ? 'வரவிருக்கும் நாற்றுகள்' : 'Upcoming Batches', cls: 'btn-info' },
            { id: 'SOLD_OUT', label: isTamil ? 'முடிவடைந்தவை' : 'Sold Out', cls: 'btn-danger' }
          ].map(tab => (
            <button 
              key={tab.id}
              type="button"
              className={`btn btn-sm px-3 py-2 rounded-pill fw-semibold transition-all d-inline-flex align-items-center gap-2 ${
                filter === tab.id 
                  ? `${tab.cls} shadow-sm border` 
                  : 'btn-outline-secondary bg-white'
              }`}
              onClick={() => setFilter(tab.id)}
            >
              <span>{tab.label}</span>
              <span className={`badge rounded-pill extra-small tabular-nums ${filter === tab.id ? 'bg-light text-dark' : 'bg-secondary bg-opacity-15 text-secondary'}`}>
                {getStatusCount(tab.id)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="row g-4">
        {filteredBatches.length === 0 ? (
          <div className="col-12">
            <div className="card-botanical p-5 text-center bg-white">
              <div className="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
                <i className="bi bi-box-seam fs-2"></i>
              </div>
              <h5 className="text-dark fw-bold mb-1">No Sapling Batches Found</h5>
              <p className="text-secondary small mb-3">No sapling batches match the current filter or search query.</p>
              {(filter !== 'ALL' || searchQuery) && (
                <button
                  type="button"
                  className="btn btn-outline-success btn-sm rounded-pill px-4 fw-semibold"
                  onClick={() => { setFilter('ALL'); setSearchQuery(''); }}
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          filteredBatches.map(b => (
            <div key={b.id} className="col-md-6 col-lg-4">
              <div className="card-botanical h-100 overflow-hidden position-relative d-flex flex-column">
                
                {/* Status Badge Ribbon */}
                <div className="position-absolute top-0 end-0 m-3 z-2" style={{ pointerEvents: 'none' }}>
                  {b.status === 'AVAILABLE' && <span className="badge rounded-pill bg-success shadow-sm px-3 py-2"><i className="bi bi-check-circle-fill me-1"></i> {isTamil ? 'கிடைக்கிறது' : 'AVAILABLE'}</span>}
                  {b.status === 'LIMITED' && <span className="badge rounded-pill bg-warning text-dark shadow-sm px-3 py-2"><i className="bi bi-exclamation-triangle-fill me-1"></i> {isTamil ? 'குறைந்த இருப்பு' : 'LIMITED'}</span>}
                  {b.status === 'COMING_SOON' && <span className="badge rounded-pill bg-info text-dark shadow-sm px-3 py-2"><i className="bi bi-clock-history me-1"></i> {isTamil ? 'வரவிருக்கிறது' : 'UPCOMING'}</span>}
                  {b.status === 'SOLD_OUT' && <span className="badge rounded-pill bg-danger shadow-sm px-3 py-2">{isTamil ? 'முடிவடைந்தது' : 'SOLD OUT'}</span>}
                </div>

                <div className="overflow-hidden bg-light position-relative w-100" style={{ height: '240px' }}>
                  <ImageCarousel 
                    images={b.images} 
                    title={b.name} 
                    subtitle={`${b.name} • Batch ID: ${b.batchCode} • ₹${b.price} / sapling`}
                    carouselId={`batch-card-${b.batchCode}`} 
                    height="240px"
                    showThumbnails={false}
                    objectFit="cover"
                  />
                </div>

                <div className="card-body p-4 d-flex flex-column justify-content-between flex-grow-1">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-1">
                      <div className="d-flex align-items-center gap-1 flex-wrap">
                        <span className="badge rounded-pill text-white font-monospace fw-bold px-2 py-1" style={{ background: '#053827' }}>
                          {b.batchCode}
                        </span>
                        {b.primaryFarmCode && (
                          <span className="badge rounded-pill bg-success-subtle text-success border border-success border-opacity-25 font-monospace px-2 py-1">
                            {b.primaryFarmCode}
                          </span>
                        )}
                      </div>
                      <span className="text-muted extra-small">
                        {(() => {
                          const treeCodes = (b.parentPalmCodes && b.parentPalmCodes.length > 0) ? b.parentPalmCodes : [b.parentPalmCode];
                          return (
                            <>
                              Mother {treeCodes.length > 1 ? 'Trees' : 'Tree'}: {(treeCodes as string[]).map((c: string, i: number) => (
                                <span key={c}>
                                  <Link href={`/parent-palm/${c}`} className="text-success fw-bold text-decoration-none hover-underline">{c}</Link>
                                  {i < treeCodes.length - 1 ? ', ' : ''}
                                </span>
                              ))}
                            </>
                          );
                        })()}
                      </span>
                    </div>

                    <h5 className="fw-bold text-dark mb-3 font-heading">{b.name}</h5>

                    <div className="p-2 px-3 rounded-3 mb-3 extra-small text-secondary d-flex justify-content-between" style={{ background: '#f8f7f3', border: '1px solid var(--border-subtle)' }}>
                      <div><i className="bi bi-calendar3 me-1 text-success"></i> {isTamil ? 'வயது' : 'Age'}: <strong className="text-dark">{b.age || getSaplingMetrics(b.seededDate).age}</strong></div>
                      <div><i className="bi bi-rulers me-1 text-success"></i> {isTamil ? 'உயரம்' : 'Height'}: <strong className="text-dark">{b.height || getSaplingMetrics(b.seededDate).height}</strong></div>
                    </div>

                    {/* Stock Stats */}
                    {(() => {
                      const netStock = Math.max(0, b.totalQuantity + (b.inventoryAdjustments || 0));
                      const adj = b.inventoryAdjustments || 0;
                      return (
                        <>
                          <div className="row g-2 text-center mb-3">
                            <div className="col-4">
                              <div className="stat-tile h-100">
                                <small className="text-muted d-block extra-small text-uppercase fw-bold">{isTamil ? 'மொத்த உற்பத்தி' : 'Net Stock'}</small>
                                <span className="fw-bold text-dark tabular-nums">{netStock}</span>
                                {adj !== 0 && (
                                  <small className="text-muted extra-small d-block text-nowrap">({adj > 0 ? `+${adj}` : adj} audit)</small>
                                )}
                              </div>
                            </div>
                            <div className="col-4">
                              <div className="stat-tile h-100" style={{ background: '#f4f7fb' }}>
                                <small className="text-muted d-block extra-small text-uppercase fw-bold">{isTamil ? 'முன்பதிவு' : 'Booked'}</small>
                                <span className="fw-bold text-primary tabular-nums">{b.bookedQuantity}</span>
                              </div>
                            </div>
                            <div className="col-4">
                              <div className="stat-tile h-100" style={{ background: '#eefaf4', borderColor: 'rgba(10,110,78,0.2)' }}>
                                <small className="text-success d-block extra-small text-uppercase fw-bold">{isTamil ? 'இருப்பு' : 'Available'}</small>
                                <span className="fw-bold text-success tabular-nums">{b.availableQuantity}</span>
                              </div>
                            </div>
                          </div>

                          <div className="mb-3">
                            <div className="progress" style={{ height: '8px', borderRadius: '9999px', backgroundColor: '#e5e7eb' }}>
                              <div 
                                className="progress-bar" 
                                role="progressbar"
                                style={{
                                  width: `${b.bookedPercentage}%`,
                                  background: 'linear-gradient(90deg, #0a6e4e 0%, #10b981 100%)',
                                  borderRadius: '9999px'
                                }}
                              ></div>
                            </div>
                            <div className="d-flex justify-content-between text-muted extra-small mt-1 tabular-nums">
                              <span>{b.bookedPercentage}% {isTamil ? 'முன்பதிவு' : 'booked'}</span>
                              <span className="fw-bold text-success">{b.availableQuantity} {isTamil ? 'கன்றுகள் இருப்பு' : 'saplings left'}</span>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  <div className="pt-3 border-top d-flex justify-content-between align-items-center gap-2">
                    <div>
                      <span className="fs-4 fw-extrabold text-success tabular-nums">₹{b.price}</span>
                      <small className="text-muted"> {isTamil ? '/ கன்று' : '/ sapling'}</small>
                    </div>
                    <div className="d-flex gap-2">
                      <Link href={`/batches/${b.batchCode}`} className="btn btn-sm btn-outline-secondary rounded-pill px-3 fw-semibold">
                        {isTamil ? 'விவரங்கள்' : 'Details'}
                      </Link>
                      {b.status !== 'SOLD_OUT' && (
                        <Link href={`/book/${b.batchCode}`} className="btn btn-sm btn-emerald text-decoration-none rounded-pill px-3">
                          {isTamil ? 'முன்பதிவு' : 'Book Now'}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
