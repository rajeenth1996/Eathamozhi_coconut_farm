import Link from 'next/link';
import { DataStore } from '@/lib/dataStore';
import { notFound } from 'next/navigation';
import ImageCarousel from '@/components/ImageCarousel';
import BatchViewTracker from '@/components/BatchViewTracker';
import { formatApproximateAge } from '@/lib/types';
import { getSaplingMetrics } from '@/lib/metrics';

export const dynamic = 'force-dynamic';

export default async function BatchDetailPage({
  params
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const allBatches = await DataStore.getBatchesAsync();
  const visibleBatches = allBatches.filter(b => b.isVisible !== false);
  const currentIndex = visibleBatches.findIndex(
    b => b.batchCode.toLowerCase() === code.toLowerCase()
  );
  const batch = currentIndex !== -1 ? visibleBatches[currentIndex] : await DataStore.getBatchByCodeAsync(code);
  if (!batch || batch.isVisible === false) {
    notFound();
  }

  const prevBatch = visibleBatches.length > 1 && currentIndex > 0
    ? visibleBatches[currentIndex - 1]
    : null;
  const nextBatch = visibleBatches.length > 1 && currentIndex !== -1 && currentIndex < visibleBatches.length - 1
    ? visibleBatches[currentIndex + 1]
    : null;

  const motherTreeCodes = (batch.parentPalmCodes && batch.parentPalmCodes.length > 0) 
    ? batch.parentPalmCodes 
    : [batch.parentPalmCode];
  const motherPalms = (await Promise.all(
    motherTreeCodes.map(c => DataStore.getParentPalmByCodeAsync(c))
  )).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="hero-ambient-mesh text-white py-5 position-relative overflow-hidden border-bottom border-success border-opacity-25">
        <div className="container position-relative">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-3">
              <li className="breadcrumb-item"><Link href="/batches" className="text-decoration-none" style={{ color: '#6ee7b7' }}>Batches</Link></li>
              <li className="breadcrumb-item active text-light opacity-75" aria-current="page">{batch.batchCode}</li>
            </ol>
          </nav>

          <div className="d-flex flex-wrap justify-content-between align-items-end gap-3">
            <div>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span className="badge rounded-pill bg-success px-3 py-2 fw-bold">{batch.status}</span>
                <span className="badge rounded-pill bg-dark text-warning font-monospace border border-warning border-opacity-50 px-3 py-2 fw-bold shadow-sm">
                  Batch ID: {batch.batchCode}
                </span>
                <BatchViewTracker key={batch.batchCode} batchCode={batch.batchCode} initialCount={batch.viewsCount ?? 0} />
              </div>

              <h1 className="fw-bold mb-0 text-white font-heading display-6">{batch.name}</h1>
            </div>
            <div className="glass-card-dark px-4 py-2 text-end">
              <span className="fs-2 fw-extrabold text-gradient-gold tabular-nums">₹{batch.price}</span>
              <small className="fs-6 text-light opacity-75"> / sapling</small>
            </div>
          </div>

          {/* In-Page Batch Navigation Bar */}
          {visibleBatches.length > 1 && (
            <div className="mt-4 pt-3 border-top border-white border-opacity-10 d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div className="d-flex align-items-center gap-2">
                {prevBatch ? (
                  <Link
                    href={`/batches/${prevBatch.batchCode}`}
                    prefetch={false}
                    className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2 rounded-pill px-3"
                  >
                    <i className="bi bi-arrow-left"></i>
                    <span>Prev: <strong className="font-monospace">{prevBatch.batchCode}</strong></span>
                  </Link>
                ) : (
                  <span className="btn btn-outline-secondary btn-sm disabled rounded-pill px-3 opacity-50">
                    <i className="bi bi-arrow-left me-1"></i> First Batch
                  </span>
                )}
              </div>

              {/* Quick Batch Pills */}
              <div className="d-flex flex-wrap justify-content-center gap-1">
                {visibleBatches.map((b) => {
                  const isCurrent = b.batchCode.toLowerCase() === batch.batchCode.toLowerCase();
                  return (
                    <Link
                      key={b.batchCode}
                      href={`/batches/${b.batchCode}`}
                      prefetch={false}
                      className={`btn btn-sm rounded-pill font-monospace extra-small px-2 py-1 ${
                        isCurrent
                          ? 'btn-success fw-bold shadow-sm'
                          : 'btn-outline-light opacity-75'
                      }`}
                      title={b.name}
                    >
                      {b.batchCode}
                    </Link>
                  );
                })}
              </div>

              <div className="d-flex align-items-center gap-2">
                {nextBatch ? (
                  <Link
                    href={`/batches/${nextBatch.batchCode}`}
                    prefetch={false}
                    className="btn btn-success btn-sm d-inline-flex align-items-center gap-2 rounded-pill px-3 fw-semibold shadow-sm"
                  >
                    <span>Next: <strong className="font-monospace">{nextBatch.batchCode}</strong></span>
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                ) : (
                  <span className="btn btn-outline-secondary btn-sm disabled rounded-pill px-3 opacity-50">
                    Last Batch <i className="bi bi-arrow-right ms-1"></i>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-5 surface-ivory">
        <div className="container">
          <div className="row g-4">
            
            {/* Left Column: Carousel & Notes */}
            <div className="col-lg-7">
              <div className="mb-4">
                <ImageCarousel 
                  images={batch.images} 
                  title={batch.name} 
                  subtitle={`${batch.name} • Batch ID: ${batch.batchCode} • ₹${batch.price} / sapling`}
                  carouselId="batchDetailCarousel" 
                  height="420px"
                  showThumbnails={true}
                  objectFit="cover"
                />
              </div>

              {/* Admin Description & Batch Notes */}
              <div className="card-botanical p-4 mb-4">
                <h5 className="fw-bold text-dark mb-3 font-heading"><i className="bi bi-file-text me-2 text-success"></i> Batch Notes</h5>
                <p className="text-secondary lh-lg">{batch.description}</p>
                <div className="p-3 rounded-3 mb-0 small" style={{ background: '#eefaf4', border: '1px solid rgba(10, 110, 78, 0.2)', color: '#065f46' }}>
                  <i className="bi bi-truck me-2"></i> <strong>Dispatch Schedule:</strong> Saplings are prepared &amp; packed next working day upon booking confirmation.
                </div>
              </div>

              {/* Traceability Card: Connected Parent Palms */}
              {motherPalms.length > 0 && (
                <div className="card-botanical p-4 border-start border-success border-4">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <span className="badge-farm-pill mb-2">
                        <i className="bi bi-shield-check"></i> VERIFIED PARENT PALM TRACEABILITY
                      </span>
                      <h5 className="fw-bold text-dark mb-0 font-heading">
                        {motherPalms.length > 1 ? `Tagged Mother Trees (${motherPalms.length})` : `Mother Tree: ${motherPalms[0].code}`}
                      </h5>
                    </div>
                  </div>
                  <p className="text-secondary small mb-3">
                    These certified saplings were harvested directly from registered ancestral mother palms with documented high yield &amp; genetic pedigree:
                  </p>
                  <div className="d-flex flex-column gap-3 mb-1">
                    {motherPalms.map(palm => (
                      <div key={palm.code} className="p-3 rounded-3 border" style={{ background: '#faf9f5' }}>
                        <div className="d-flex justify-content-between align-items-center mb-1 flex-wrap gap-1">
                          <strong className="text-dark">
                            <i className="bi bi-tree-fill text-success me-1"></i>
                            {palm.motherTreeCode || palm.code} &mdash; {palm.name}
                          </strong>
                          <div className="d-flex gap-1 align-items-center">
                            <span className="badge bg-dark text-white font-monospace">Farm ID: {palm.farmCode}</span>
                            <span className="badge bg-warning text-dark">{formatApproximateAge(palm.age)}</span>
                          </div>
                        </div>
                        <small className="text-muted d-block mb-1">
                          <span className="text-success fw-semibold">{palm.healthStatus}</span>
                        </small>
                        <p className="text-secondary extra-small mb-2">{palm.yieldHistory}</p>
                        <Link href={`/parent-palm/${palm.code}`} className="btn btn-outline-success btn-sm fw-bold extra-small rounded-pill px-3">
                          View {palm.motherTreeCode || palm.code} Full Profile <i className="bi bi-arrow-right ms-1"></i>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Key Info & Booking Box */}
            <div className="col-lg-5">
              <div className="card-botanical p-4 sticky-top" style={{ top: '90px', boxShadow: 'var(--shadow-md)' }}>
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                  <h4 className="fw-bold text-dark mb-0 font-heading">Batch Dossier &amp; Dates</h4>
                  <span className="badge rounded-pill bg-success-subtle text-success border border-success border-opacity-25 extra-small fw-bold">
                    Live Stock
                  </span>
                </div>

                <table className="table table-borderless mb-4 small">
                  <tbody>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Batch Name</td>
                      <td className="fw-bold text-dark text-end py-2">{batch.name}</td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Batch ID</td>
                      <td className="fw-bold text-end py-2">
                        <span className="badge bg-dark text-white font-monospace px-2 py-1 fw-bold">
                          {batch.batchCode}
                        </span>
                      </td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Farm ID</td>
                      <td className="fw-bold text-end py-2">
                        <span className="badge bg-success-subtle text-success border border-success border-opacity-25 font-monospace px-2 py-1">
                          {Array.from(new Set((batch.sources && batch.sources.length > 0) ? batch.sources.map((s: any) => s.farmCode) : [batch.primaryFarmCode || 'ETH-RA-F001'])).join(', ')}
                        </span>
                      </td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Age</td>
                      <td className="fw-bold text-dark text-end py-2"><span className="badge bg-success-subtle text-success border border-success border-opacity-25">{batch.age || getSaplingMetrics(batch.seededDate).age}</span></td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Height</td>
                      <td className="fw-bold text-dark text-end py-2">{batch.height || getSaplingMetrics(batch.seededDate).height}</td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Coconut Cut Date</td>
                      <td className="fw-bold text-dark text-end py-2 tabular-nums">{batch.harvestDate || '2026-01-05'}</td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Seeded On Date</td>
                      <td className="fw-bold text-success text-end py-2 tabular-nums">{batch.seededDate || '2026-01-15'}</td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Total Seednuts Produced</td>
                      <td className="fw-bold text-dark text-end py-2 tabular-nums">{batch.totalQuantity}</td>
                    </tr>
                    {batch.inventoryAdjustments !== 0 && (
                      <tr className="border-bottom bg-warning-subtle">
                        <td className="text-muted py-2">Audit Inventory Adjustment</td>
                        <td className="fw-bold text-danger text-end py-2 tabular-nums">
                          {batch.inventoryAdjustments > 0 ? `+${batch.inventoryAdjustments}` : batch.inventoryAdjustments} saplings
                        </td>
                      </tr>
                    )}
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Net Seedling Stock</td>
                      <td className="fw-bold text-dark text-end py-2 tabular-nums">{batch.totalQuantity + (batch.inventoryAdjustments || 0)}</td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Booked / Sold Quantity</td>
                      <td className="fw-bold text-primary text-end py-2 fs-6 tabular-nums">{batch.bookedQuantity}</td>
                    </tr>
                    <tr className="border-bottom">
                      <td className="text-muted py-2">Currently Available</td>
                      <td className="fw-bold text-success text-end py-2 fs-5 tabular-nums">{batch.availableQuantity}</td>
                    </tr>
                    <tr>
                      <td className="text-muted py-2">Unit Price</td>
                      <td className="fw-bold text-success text-end py-2 fs-5 tabular-nums">₹{batch.price}</td>
                    </tr>
                  </tbody>
                </table>

                {/* Progress Bar Visual */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between small fw-bold mb-1 tabular-nums">
                    <span>Stock Status</span>
                    <span className="text-success">{batch.bookedPercentage}% Booked</span>
                  </div>
                  <div className="progress" style={{ height: '10px', borderRadius: '9999px', backgroundColor: '#e5e7eb' }}>
                    <div
                      className="progress-bar"
                      style={{
                        width: `${batch.bookedPercentage}%`,
                        background: 'linear-gradient(90deg, #0a6e4e 0%, #10b981 100%)',
                        borderRadius: '9999px'
                      }}
                    ></div>
                  </div>
                  <small className="text-muted d-block text-center mt-2 tabular-nums">{batch.availableQuantity} saplings left in stock</small>
                </div>

                <Link href={`/book/${batch.batchCode}`} className="btn-emerald w-100 py-3 fs-6 text-decoration-none">
                  <i className="bi bi-cart-check-fill"></i> Book This Batch Now
                </Link>

                <div className="text-center mt-3">
                  <a href="https://wa.me/919486880641" target="_blank" rel="noreferrer" className="text-success small fw-bold text-decoration-none hover-underline">
                    <i className="bi bi-whatsapp me-1"></i> Have questions? Chat with our Farm Admin
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Previous / Next Batch Navigation */}
          {visibleBatches.length > 1 && (
            <div className="row g-3 mt-4 pt-3 border-top mb-5 pb-4 mb-md-0 pb-md-0">
              <div className="col-6">
                {prevBatch ? (
                  <Link
                    href={`/batches/${prevBatch.batchCode}`}
                    className="card-botanical p-3 text-decoration-none h-100 d-flex flex-row align-items-center gap-3"
                  >
                    <span className="btn btn-outline-success rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-arrow-left fs-5"></i>
                    </span>
                    <div className="overflow-hidden">
                      <small className="text-muted text-uppercase extra-small fw-bold d-block">Previous Batch</small>
                      <div className="fw-bold text-dark text-truncate">{prevBatch.name}</div>
                      <span className="badge bg-dark font-monospace extra-small mt-1">{prevBatch.batchCode}</span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href="/batches"
                    className="card-botanical p-3 text-decoration-none h-100 d-flex flex-row align-items-center gap-3"
                  >
                    <span className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-grid fs-5"></i>
                    </span>
                    <div>
                      <small className="text-muted text-uppercase extra-small fw-bold d-block">Back to Catalog</small>
                      <div className="fw-bold text-dark">View All Batches</div>
                    </div>
                  </Link>
                )}
              </div>

              <div className="col-6">
                {nextBatch ? (
                  <Link
                    href={`/batches/${nextBatch.batchCode}`}
                    className="card-botanical p-3 text-decoration-none h-100 d-flex flex-row-reverse align-items-center justify-content-start text-end gap-3"
                  >
                    <span className="btn btn-success rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-arrow-right fs-5"></i>
                    </span>
                    <div className="overflow-hidden">
                      <small className="text-success text-uppercase extra-small fw-bold d-block">Next Batch</small>
                      <div className="fw-bold text-dark text-truncate">{nextBatch.name}</div>
                      <span className="badge bg-dark font-monospace extra-small mt-1">{nextBatch.batchCode}</span>
                    </div>
                  </Link>
                ) : (
                  <Link
                    href="/batches"
                    className="card-botanical p-3 text-decoration-none h-100 d-flex flex-row-reverse align-items-center justify-content-start text-end gap-3"
                  >
                    <span className="btn btn-outline-secondary rounded-circle p-2 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-grid fs-5"></i>
                    </span>
                    <div>
                      <small className="text-muted text-uppercase extra-small fw-bold d-block">All Batches</small>
                      <div className="fw-bold text-dark">Browse Full Catalog</div>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Mobile Book Button */}
      <div className="fixed-bottom bg-white p-3 border-top d-md-none shadow-lg z-3" style={{ backdropFilter: 'blur(12px)' }}>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div>
            <span className="fw-bold text-dark font-monospace">{batch.batchCode}</span>
            <small className="text-muted d-block tabular-nums">₹{batch.price} / sapling</small>
          </div>
          <span className="badge rounded-pill bg-success tabular-nums">{batch.availableQuantity} Available</span>
        </div>
        <Link href={`/book/${batch.batchCode}`} className="btn-emerald w-100 fw-bold py-2 text-decoration-none">
          Book This Batch
        </Link>
      </div>
    </>
  );
}
