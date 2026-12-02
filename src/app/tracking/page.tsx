'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

function TrackingContent() {
  const { isTamil } = useLanguage();
  const searchParams = useSearchParams();
  const initialMobile = searchParams.get('mobile') || searchParams.get('id') || searchParams.get('bookingId') || '';

  const [mobile, setMobile] = useState(initialMobile);
  const [bookings, setBookings] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchOrders = async (mob: string) => {
    const cleanMob = mob.trim();
    if (!cleanMob) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/bookings?mobile=${encodeURIComponent(cleanMob)}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setBookings(data);
        } else {
          setBookings([]);
          setError(`No coconut sapling orders found registered with phone number "${cleanMob}".`);
        }
      } else {
        setBookings([]);
        setError('Unable to fetch orders. Please try again.');
      }
    } catch {
      setError('Error fetching tracking info. Please check network.');
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  useEffect(() => {
    if (initialMobile) {
      fetchOrders(initialMobile);
    }
  }, [initialMobile]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrders(mobile);
  };

  const steps = ['Pre-order', 'Payment review', 'Confirmed', 'Preparing', 'Packed', 'Dispatched', 'Delivered'];

  return (
    <>
      <section className="hero-ambient-mesh text-white py-5 position-relative overflow-hidden border-bottom border-success border-opacity-25">
        <div className="container position-relative py-3">
          <span className="badge-gi-pill mb-2">
            <i className="bi bi-truck"></i> {isTamil ? 'நேரடி ஆர்டர் கண்காணிப்பு' : 'REAL-TIME ORDER TRACKER'}
          </span>
          <h1 className="fw-bold mb-1 text-white font-heading display-5">
            {isTamil ? 'உங்கள் தென்னங்கன்றுகள் ஆர்டரை கண்காணிக்க' : 'Track Your Sapling Orders'}
          </h1>
          <p className="text-light opacity-90 small mt-1 mb-0">
            {isTamil 
              ? 'உங்கள் கைபேசி எண்ணை உள்ளிட்டு ஆர்டர் விவரங்கள் மற்றும் பார்சல் நிலையை காண்க' 
              : 'Enter your registered phone number to view all your coconut sapling orders and live dispatch status.'}
          </p>
        </div>
      </section>

      <section className="py-5 surface-ivory">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          {/* Phone Number Search Card */}
          <div className="card-botanical p-4 mb-4 bg-white">
            <h5 className="fw-bold text-dark mb-3 font-heading">
              <i className="bi bi-phone-vibrate me-2 text-success"></i> 
              {isTamil ? 'உங்கள் கைபேசி எண்ணை உள்ளிடவும்' : 'Enter Your Phone Number'}
            </h5>
            <form onSubmit={handleSearch} className="row g-2 align-items-center">
              <div className="col-md-9">
                <div className="input-group input-group-lg">
                  <span className="input-group-text bg-white border-end-0 text-success">
                    <i className="bi bi-telephone"></i>
                  </span>
                  <input 
                    type="tel" 
                    className="form-control border-start-0 ps-0 tabular-nums" 
                    placeholder={isTamil ? '10 இலக்க தொலைபேசி / வாட்ஸ்அப் எண்...' : 'Enter 10-digit Phone / WhatsApp Number...'}
                    value={mobile}
                    onChange={e => setMobile(e.target.value)}
                    required
                  />
                  {mobile && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => { setMobile(''); setBookings([]); setError(''); setSearched(false); }}
                      aria-label="Clear mobile number"
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  )}
                </div>
              </div>

              <div className="col-md-3">
                <button type="submit" className="btn-emerald w-100 py-3" disabled={loading}>
                  {loading ? (
                    <span><span className="spinner-border spinner-border-sm me-1"></span> {isTamil ? 'தேடுகிறது...' : 'Searching...'}</span>
                  ) : (
                    <span><i className="bi bi-search me-1"></i> {isTamil ? 'ஆர்டரை காண்க' : 'Track Orders'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>

          {error && (
            <div className="card-botanical p-4 text-center mb-4 border-warning bg-white">
              <i className="bi bi-exclamation-triangle-fill fs-2 text-warning d-block mb-2"></i>
              <h6 className="fw-bold text-dark mb-1">{error}</h6>
              <small className="text-muted">Double check your mobile number or contact farm support on WhatsApp for help.</small>
            </div>
          )}

          {/* Orders List Result */}
          {bookings.length > 0 && (
            <div>
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 px-1 gap-2">
                <h5 className="fw-bold text-dark mb-0 font-heading">Your Orders ({bookings.length})</h5>
                <small className="text-muted">Showing all orders for <strong className="tabular-nums text-dark">{mobile}</strong></small>
              </div>

              <div className="d-flex flex-column gap-4">
                {bookings.map((booking) => {
                  const currentStepIndex = steps.indexOf(booking.bookingStatus) !== -1 
                    ? steps.indexOf(booking.bookingStatus) 
                    : 0;
                  const fillPercent = (currentStepIndex / (steps.length - 1)) * 100;

                  const whatsappMsg = 
`🌴 *ORDER INQUIRY - EATHAMOZHI COCONUT FARM*

*Booking ID:* ${booking.bookingId}
*Customer:* ${booking.customerName}
*Saplings:* ${booking.quantity} Saplings (${booking.batchCode})
*Status:* ${booking.bookingStatus}

I would like an update on my order status. Thank you!`;
                  const waUrl = `https://wa.me/919486880641?text=${encodeURIComponent(whatsappMsg)}`;

                  return (
                    <div key={booking.id || booking.bookingId} className="card-botanical p-4 bg-white" style={{ boxShadow: 'var(--shadow-md)' }}>
                      
                      {/* Header */}
                      <div className="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-3 mb-3 gap-2">
                        <div>
                          <small className="text-muted text-uppercase d-block fw-bold extra-small">BOOKING REFERENCE</small>
                          <h4 className="fw-extrabold text-success mb-0 font-monospace">{booking.bookingId}</h4>
                          <small className="text-secondary tabular-nums">{new Date(booking.createdAt).toLocaleDateString()} at {new Date(booking.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
                        </div>
                        <div className="text-sm-end">
                          {booking.isPreOrder || booking.orderType === 'PRE_ORDER' || booking.bookingStatus === 'Pre-order' ? (
                            <div className="d-flex flex-wrap gap-2 justify-content-sm-end">
                              <span className="badge rounded-pill bg-warning text-dark px-3 py-2 tabular-nums">
                                PRE-ORDER (Adv: ₹{(booking.paidAmount || booking.advancePaid || Math.round(booking.totalAmount / 2)).toLocaleString()})
                              </span>
                              <span className="badge rounded-pill bg-danger px-3 py-2 tabular-nums">
                                Balance: ₹{(booking.balanceAmount ?? Math.max(0, booking.totalAmount - (booking.paidAmount || Math.round(booking.totalAmount / 2)))).toLocaleString()}
                              </span>
                            </div>
                          ) : (
                            <div className="d-flex flex-wrap gap-2 justify-content-sm-end">
                              <span className="badge rounded-pill bg-success px-3 py-2 tabular-nums">PAID (₹{booking.totalAmount.toLocaleString()})</span>
                              <span className={`badge rounded-pill px-3 py-2 ${booking.bookingStatus === 'Payment review' ? 'bg-warning text-dark' : 'bg-dark'}`}>
                                {booking.bookingStatus}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Fully Visible Fulfillment Timeline (Desktop Horizontal Grid + Mobile Vertical Stepper) */}
                      <div className="p-3 p-md-4 mb-4 rounded-4 border" style={{ background: '#faf9f5' }}>
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                          <small className="fw-bold text-dark text-uppercase extra-small tracking-wider mb-0">
                            <i className="bi bi-signpost-split text-success me-1"></i> Fulfillment Timeline
                          </small>
                          <span className="badge rounded-pill bg-success-subtle text-success border border-success border-opacity-25 extra-small fw-bold tabular-nums">
                            Stage {currentStepIndex + 1} of {steps.length}: {steps[currentStepIndex]}
                          </span>
                        </div>

                        {/* Desktop Horizontal 7-Column Track (100% visible, zero overflow) */}
                        <div className="d-none d-md-block position-relative pt-1 pb-1">
                          {/* Track Line precisely connecting center of step 1 to center of step 7 */}
                          <div
                            className="position-relative"
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                              alignItems: 'start'
                            }}
                          >
                            <div
                              style={{
                                position: 'absolute',
                                top: '15px',
                                left: 'calc(100% / 14)',
                                right: 'calc(100% / 14)',
                                height: '4px',
                                backgroundColor: '#e2e8f0',
                                borderRadius: '9999px',
                                zIndex: 0
                              }}
                            >
                              <div
                                style={{
                                  width: `${fillPercent}%`,
                                  height: '100%',
                                  background: 'linear-gradient(90deg, #065f46 0%, #10b981 100%)',
                                  borderRadius: '9999px',
                                  transition: 'width 0.4s ease'
                                }}
                              />
                            </div>

                            {steps.map((st, idx) => {
                              const isDone = idx <= currentStepIndex;
                              const isCurrent = idx === currentStepIndex;
                              return (
                                <div key={st} className="text-center px-1 position-relative" style={{ zIndex: 2 }}>
                                  <div
                                    className="rounded-circle d-inline-flex align-items-center justify-content-center mx-auto position-relative"
                                    style={{
                                      zIndex: 2,
                                      width: '34px',
                                      height: '34px',
                                      fontSize: '0.78rem',
                                      fontWeight: 700,
                                      background: isDone ? 'linear-gradient(135deg, #065f46 0%, #10b981 100%)' : '#ffffff',
                                      color: isDone ? '#ffffff' : '#64748b',
                                      border: isDone ? '2px solid #0a6e4e' : '2px solid #cbd5e1',
                                      outline: '4px solid #faf9f5',
                                      boxShadow: isCurrent ? '0 0 0 6px rgba(16, 185, 129, 0.22)' : '0 1px 2px rgba(0,0,0,0.06)'
                                    }}
                                  >
                                    {isDone ? <i className="bi bi-check-lg"></i> : idx + 1}
                                  </div>
                                  <small
                                    className={`d-block mt-2 ${isCurrent ? 'text-success fw-extrabold' : isDone ? 'text-dark fw-semibold' : 'text-muted'}`}
                                    style={{ fontSize: '0.72rem', lineHeight: 1.25 }}
                                  >
                                    {st}
                                  </small>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Mobile Vertical Timeline (All 7 stages 100% visible) */}
                        <div className="d-md-none">
                          <div className="d-flex flex-column gap-2">
                            {steps.map((st, idx) => {
                              const isDone = idx <= currentStepIndex;
                              const isCurrent = idx === currentStepIndex;
                              return (
                                <div key={st} className="d-flex align-items-center gap-3">
                                  <div
                                    className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{
                                      width: '28px',
                                      height: '28px',
                                      fontSize: '0.74rem',
                                      fontWeight: 700,
                                      background: isDone ? 'linear-gradient(135deg, #065f46 0%, #10b981 100%)' : '#ffffff',
                                      color: isDone ? '#ffffff' : '#64748b',
                                      border: isDone ? '2px solid #0a6e4e' : '2px solid #cbd5e1',
                                      boxShadow: isCurrent ? '0 0 0 3px rgba(16, 185, 129, 0.22)' : 'none'
                                    }}
                                  >
                                    {isDone ? <i className="bi bi-check-lg"></i> : idx + 1}
                                  </div>
                                  <div className="d-flex justify-content-between align-items-center flex-grow-1 py-1 border-bottom border-light">
                                    <span className={`small ${isCurrent ? 'text-success fw-bold' : isDone ? 'text-dark fw-semibold' : 'text-muted'}`}>
                                      {st}
                                    </span>
                                    {isCurrent && (
                                      <span className="badge rounded-pill bg-success extra-small">Current</span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Order Logistics Details */}
                      <div className="row g-3 p-3 rounded-4 border small mb-3 mx-0" style={{ background: '#faf9f5' }}>
                        <div className="col-md-4">
                          <span className="text-muted d-block extra-small text-uppercase fw-bold">Batch &amp; Quantity</span>
                          <strong className="text-dark tabular-nums">{booking.quantity} Saplings ({booking.batchCode})</strong>
                        </div>

                        <div className="col-md-4">
                          <span className="text-muted d-block extra-small text-uppercase fw-bold">Preferred Courier</span>
                          <strong className="text-success">{booking.deliveryService || 'MSS Parcel Service'}</strong>
                        </div>

                        <div className="col-md-4">
                          <span className="text-muted d-block extra-small text-uppercase fw-bold">Nearest Delivery Hub</span>
                          <strong className="text-dark">{booking.nearestHub || 'District Main Hub'}</strong>
                        </div>

                        <div className="col-md-6">
                          <span className="text-muted d-block extra-small text-uppercase fw-bold">Expected Delivery Date</span>
                          <strong className="text-dark tabular-nums">{booking.expectedDeliveryDate || 'As scheduled'}</strong>
                        </div>

                        <div className="col-md-6">
                          <span className="text-muted d-block extra-small text-uppercase fw-bold">Delivery Address</span>
                          <span className="text-dark fw-semibold">{booking.address}, {booking.district}, {booking.state} - {booking.pinCode}</span>
                        </div>

                        {(booking.isPreOrder || booking.orderType === 'PRE_ORDER' || booking.bookingStatus === 'Pre-order' || (booking.balanceAmount && booking.balanceAmount > 0)) && (
                          <div className="col-12 mt-2">
                            <div className="p-2 px-3 bg-warning bg-opacity-10 border border-warning rounded-3 d-flex flex-wrap justify-content-between align-items-center small gap-2">
                              <span><strong><i className="bi bi-clock-history me-1 text-warning"></i> Order Type:</strong> Pre-Order (50% Advance)</span>
                              <span className="tabular-nums"><strong>Advance Paid:</strong> ₹{(booking.paidAmount || booking.advancePaid || Math.round(booking.totalAmount / 2)).toLocaleString()}</span>
                              <span className="text-danger fw-bold tabular-nums"><strong>Remaining Balance:</strong> ₹{(booking.balanceAmount ?? Math.max(0, booking.totalAmount - (booking.paidAmount || Math.round(booking.totalAmount / 2)))).toLocaleString()}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Dispatch Courier Information */}
                      {booking.bookingStatus === 'Dispatched' || booking.bookingStatus === 'Delivered' ? (
                        <div className="p-3 rounded-3 mb-3" style={{ background: '#eefaf4', border: '1px solid rgba(10,110,78,0.22)' }}>
                          <h6 className="fw-bold text-success mb-2"><i className="bi bi-truck me-2"></i> Courier Dispatch Details</h6>
                          <div className="row g-2 small">
                            <div className="col-6">Partner: <strong>{booking.courierName || 'Professional Couriers'}</strong></div>
                            <div className="col-6 text-end">Tracking No: <strong className="font-monospace text-dark">{booking.trackingId || 'PR12948572IN'}</strong></div>
                          </div>
                          <div className="mt-2 text-end">
                            <a href={`https://www.google.com/search?q=${booking.trackingId}`} target="_blank" rel="noreferrer" className="btn btn-sm btn-success fw-bold rounded-pill px-3">
                              <i className="bi bi-box-arrow-up-right me-1"></i> Track Shipment Online
                            </a>
                          </div>
                        </div>
                      ) : (
                        <div className="alert alert-info border-info-subtle mb-3 p-3 rounded-3 extra-small">
                          <i className="bi bi-info-circle me-1"></i> <strong>Order Status:</strong> {booking.bookingStatus === 'Payment review' ? 'Payment is under review by farm admin. Stock reserved!' : 'Saplings are being prepared in our farm dispatch crate.'}
                        </div>
                      )}

                      {/* Action Links */}
                      <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center pt-2 border-top">
                        <Link href={`/confirmation/${booking.bookingId}?name=${encodeURIComponent(booking.customerName)}&qty=${booking.quantity}&batch=${booking.batchCode}&amount=${booking.totalAmount}&mobile=${booking.whatsapp}&date=${encodeURIComponent(booking.expectedDeliveryDate || '')}&courier=${encodeURIComponent(booking.deliveryService || '')}&hub=${encodeURIComponent(booking.nearestHub || '')}`} className="btn btn-sm btn-outline-dark rounded-pill px-3">
                          <i className="bi bi-file-earmark-text me-1"></i> View Order Receipt
                        </Link>
                        <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-success fw-bold rounded-pill px-3">
                          <i className="bi bi-whatsapp me-1"></i> WhatsApp Farm Admin
                        </a>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {!searched && (
            <div className="card-botanical p-5 text-center text-muted bg-white">
              <div className="rounded-circle bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '58px', height: '58px' }}>
                <i className="bi bi-search fs-4"></i>
              </div>
              <h6 className="fw-bold text-dark mb-1">Look Up Any Consignment</h6>
              <p className="small mb-0">Enter your 10-digit mobile number above to view all your coconut sapling orders &amp; live delivery progress.</p>
            </div>
          )}

        </div>
      </section>
    </>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="text-center py-5">Loading order tracker...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
