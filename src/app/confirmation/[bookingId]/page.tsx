'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function BookingConfirmationPage({
  params
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const resolvedParams = use(params);
  const bookingId = resolvedParams.bookingId;
  const searchParams = useSearchParams();

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(false);

  const nameParam = searchParams.get('name') || 'Customer';
  const qtyParam = searchParams.get('qty') || '0';
  const batchParam = searchParams.get('batch') || 'EM-BATCH';
  const amountParam = searchParams.get('amount') || '0';
  const mobileParam = searchParams.get('mobile') || '';
  const dateParam = searchParams.get('date') || 'Within 7 Days';
  const courierParam = searchParams.get('courier') || 'ST Couriers';
  const hubParam = searchParams.get('hub') || 'District Main Hub';
  const addrParam = searchParams.get('addr') || 'Address registered with order';
  const isPreOrderParam = searchParams.get('isPreOrder') === 'true';
  const paidParam = searchParams.get('paid');
  const balParam = searchParams.get('bal');

  useEffect(() => {
    fetch(`/api/bookings/${bookingId}`)
      .then(res => {
        if (res.ok) return res.json();
        return null;
      })
      .then(data => {
        if (data && !data.error) {
          setBooking(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [bookingId]);

  const displayId = booking?.bookingId || bookingId;
  const displayName = booking?.customerName || nameParam;
  const displayMobile = booking?.whatsapp || booking?.mobile || mobileParam;
  const displayQty = booking?.quantity || Number(qtyParam);
  const displayBatch = booking?.batchCode || batchParam;
  const displayAmount = booking?.totalAmount || Number(amountParam);
  const displayDate = booking?.expectedDeliveryDate || dateParam;
  const displayCourier = booking?.deliveryService || courierParam || 'MSS Parcel Service';
  const displayHub = booking?.nearestHub || hubParam || 'Main Hub';
  const displayAddr = booking 
    ? (booking.address && !booking.address.includes(booking.district)
        ? `${booking.address}, ${booking.district}, ${booking.state} - ${booking.pinCode}`
        : (booking.address || `${booking.district}, ${booking.state} - ${booking.pinCode}`))
    : (addrParam || 'District Main Hub');
  const displayScreenshot = booking?.paymentScreenshotUrl;
  const isPreOrder = Boolean(booking?.isPreOrder || booking?.orderType === 'PRE_ORDER' || booking?.bookingStatus === 'Pre-order' || isPreOrderParam);
  const displayPaid = booking?.paidAmount || booking?.advancePaid || (paidParam ? Number(paidParam) : (isPreOrder ? Math.round(displayAmount / 2) : displayAmount));
  const displayBal = booking?.balanceAmount ?? (balParam ? Number(balParam) : (isPreOrder ? Math.max(0, displayAmount - displayPaid) : 0));

  const upiId = process.env.NEXT_PUBLIC_UPI_ID || 'rajeenth1@ybl';
  const upiDisplayName = process.env.NEXT_PUBLIC_UPI_DISPLAY_NAME || 'eathamozhi coconut farm';
  const billNotePrefix = process.env.NEXT_PUBLIC_UPI_BILL_NOTE_PREFIX || 'Coconut order';

  const whatsappMsg = 
`🌴 *NEW SAPLING ORDER - EATHAMOZHI COCONUT FARM*

*Booking ID:* ${displayId}
*Customer Name:* ${displayName}
*Phone / WhatsApp:* ${displayMobile}
*Sapling Count:* ${displayQty} Saplings
*Batch Code:* ${displayBatch}
*Order Type:* ${isPreOrder ? 'Pre-Order (50% Advance Booking)' : 'Complete Order (100% Payment)'}\n*Total Order Value:* ₹${Number(displayAmount).toLocaleString()}\n*Amount Paid (50% Advance):* ₹${Number(displayPaid).toLocaleString()}${isPreOrder ? `\n*⚠️ Balance to be Paid (at dispatch):* ₹${Number(displayBal).toLocaleString()}` : ''}
*Expected Delivery Date:* ${displayDate}
*Preferred Courier / Delivery Service:* ${displayCourier}
*Nearest Delivery Hub / Town Hub:* ${displayHub}
*UPI ID Paid to:* ${upiId} (${upiDisplayName})
*Bill Note:* ${billNotePrefix} - ${displayQty} saplings

*Delivery Location:*
${displayAddr}

🔍 *Track Order Status Online:*\n${process.env.NEXT_PUBLIC_SITE_URL || 'https://eathamozhi-coconut-farm.vercel.app'}/tracking?bookingId=${encodeURIComponent(displayId)}&mobile=${encodeURIComponent(displayMobile)}\n\nPlease confirm our order and dispatch details. Thank you!`;

  const encodedWa = encodeURIComponent(whatsappMsg);
  const waUrl = `https://wa.me/919486880641?text=${encodedWa}`;

  const handleCopyId = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(displayId).then(() => {
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2000);
      }).catch(() => {});
    }
  };

  return (
    <>
      <section className="hero-ambient-mesh text-white py-5 text-center border-bottom border-success border-opacity-25">
        <div className="container py-3">
          <div
            className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow-lg"
            style={{
              width: '74px',
              height: '74px',
              background: 'linear-gradient(135deg, #0a6e4e 0%, #10b981 100%)',
              border: '2px solid rgba(255,255,255,0.3)'
            }}
          >
            <i className="bi bi-check-lg text-white fs-1"></i>
          </div>
          <div>
            <span className="badge-gi-pill mb-2">PAYMENT SUBMITTED</span>
          </div>
          <h1 className="display-5 fw-bold font-heading mb-2">Booking Details Recorded!</h1>
          <p className="lead opacity-90 mb-0">Thank you for supporting Eathamozhi Coconut Farm.</p>
        </div>
      </section>

      <section className="py-5 surface-ivory">
        <div className="container" style={{ maxWidth: '820px' }}>
          
          {/* Action Box: Trigger WhatsApp Chat Directly */}
          <div className="card-botanical p-4 mb-4 text-center" style={{ background: '#eefaf4', borderColor: 'rgba(10, 110, 78, 0.28)' }}>
            <h5 className="fw-bold text-success mb-2 font-heading">
              <i className="bi bi-whatsapp me-2 fs-4"></i> Complete Order via WhatsApp
            </h5>
            <p className="text-secondary small mb-3">
              Click the button below to send your pre-filled order details directly to our farm admin on WhatsApp!
            </p>
            <a 
              href={waUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-emerald w-100 py-3 fs-5 text-decoration-none"
            >
              <i className="bi bi-whatsapp"></i> Send Order Details to WhatsApp Now
            </a>
          </div>
          
          <div className="card-botanical p-4 p-md-5 mb-4 bg-white" style={{ boxShadow: 'var(--shadow-md)' }}>
            <div className="text-center border-bottom pb-4 mb-4">
              <small className="text-muted d-block text-uppercase extra-small fw-bold tracking-wider">YOUR UNIQUE BOOKING REFERENCE</small>
              <div className="d-inline-flex align-items-center justify-content-center gap-2 my-2">
                <h2 className="fw-extrabold text-success display-6 mb-0 font-monospace">{displayId}</h2>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="btn btn-sm btn-outline-success rounded-pill px-2 py-1 extra-small"
                  title="Copy Booking ID"
                >
                  {copiedId ? <><i className="bi bi-check2"></i> Copied</> : <><i className="bi bi-copy"></i> Copy</>}
                </button>
              </div>
              {loading && <div className="extra-small text-muted mb-2">Syncing latest booking status...</div>}
              <div>
                {isPreOrder ? (
                  <div className="d-flex flex-wrap gap-2 justify-content-center">
                    <span className="badge rounded-pill bg-warning text-dark border border-warning px-3 py-2 fw-bold tabular-nums">
                      <i className="bi bi-clock-history me-1"></i> PRE-ORDER (50% ADVANCE: ₹{Number(displayPaid).toLocaleString()})
                    </span>
                    <span className="badge rounded-pill bg-danger px-3 py-2 fw-bold tabular-nums">
                      BALANCE DUE: ₹{Number(displayBal).toLocaleString()}
                    </span>
                  </div>
                ) : (
                  <span className="badge rounded-pill bg-success-subtle text-success border border-success border-opacity-25 px-3 py-2 fw-bold tabular-nums">
                    <i className="bi bi-check-circle-fill me-1"></i> SUBMITTED (₹{Number(displayAmount).toLocaleString()})
                  </span>
                )}
              </div>
            </div>

            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <div className="p-3 rounded-4 border h-100" style={{ background: '#faf9f5' }}>
                  <h6 className="fw-bold text-dark mb-3 font-heading">Booking Summary</h6>
                  <ul className="list-unstyled text-secondary small mb-0 d-flex flex-column gap-2">
                    <li className="d-flex justify-content-between"><span>Batch Code:</span> <strong className="text-dark font-monospace">{displayBatch}</strong></li>
                    <li className="d-flex justify-content-between"><span>Quantity:</span> <strong className="text-dark tabular-nums">{displayQty} Saplings</strong></li>
                    <li className="d-flex justify-content-between"><span>Expected Delivery:</span> <strong className="text-success tabular-nums">{displayDate}</strong></li>
                    <li className="d-flex justify-content-between border-top pt-2"><span>Total Order Value:</span> <strong className="text-dark tabular-nums">₹{Number(displayAmount).toLocaleString()}</strong></li>
                    {isPreOrder && (
                      <>
                        <li className="d-flex justify-content-between text-success"><span>50% Advance Paid:</span> <strong className="tabular-nums">₹{Number(displayPaid).toLocaleString()}</strong></li>
                        <li className="d-flex justify-content-between text-danger"><span>Balance Due at Dispatch:</span> <strong className="tabular-nums">₹{Number(displayBal).toLocaleString()}</strong></li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="col-md-6">
                <div className="p-3 rounded-4 border h-100" style={{ background: '#faf9f5' }}>
                  <h6 className="fw-bold text-dark mb-3 font-heading">Delivery &amp; Logistics Details</h6>
                  <p className="text-secondary small mb-3">
                    <strong className="text-dark d-block">{displayName}</strong>
                    {displayAddr}<br />
                    Mobile: <span className="tabular-nums fw-semibold text-dark">{displayMobile}</span>
                  </p>
                  <div className="p-2 px-3 bg-white rounded-3 border small">
                    <div className="mb-1"><strong>Courier Service:</strong> <span className="text-success fw-bold">{displayCourier}</span></div>
                    <div><strong>Nearest Delivery Hub:</strong> <span className="text-dark fw-bold">{displayHub}</span></div>
                  </div>
                </div>
              </div>
            </div>

            {displayScreenshot && (
              <div className="p-3 rounded-4 border mb-4 text-center" style={{ background: '#faf9f5' }}>
                <small className="text-muted d-block fw-bold mb-2"><i className="bi bi-camera me-1 text-success"></i> Payment Screenshot Attached</small>
                <img src={displayScreenshot} alt="Payment Receipt" className="img-fluid rounded-3 border mb-2 shadow-sm" style={{ maxHeight: '220px' }} />
                <div className="alert alert-success border-success mt-2 mb-0 py-2 px-3 rounded-3 small">
                  <i className="bi bi-cloud-check-fill text-success me-1"></i> Uploaded receipts are saved directly to Cloudinary storage for admin approval. The receipts will be reviewed and approved by farm admin.
                </div>
              </div>
            )}

            <div className="d-flex flex-wrap gap-2 justify-content-center border-top pt-4">
              <Link href={`/tracking?id=${displayId}&mobile=${displayMobile}`} className="btn-emerald text-decoration-none px-4">
                <i className="bi bi-truck"></i> Track Order Status
              </Link>
              <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-outline-success fw-bold rounded-3 px-3 py-2">
                <i className="bi bi-whatsapp me-1"></i> Resend WhatsApp Message
              </a>
              <Link href="/" className="btn btn-outline-secondary rounded-3 px-3 py-2">
                Return to Home
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
