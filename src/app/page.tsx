import Link from 'next/link';
import { DataStore } from '@/lib/dataStore';
import LiveStockTerminal from '@/components/LiveStockTerminal';
import PlantingCalculator from '@/components/PlantingCalculator';
import HeroVideo from '@/components/HeroVideo';
import ImageCarousel from '@/components/ImageCarousel';
import YouTubeSection from '@/components/YouTubeSection';
import CoconutPalmIcon from '@/components/CoconutPalmIcon';
import { formatApproximateAge } from '@/lib/types';
import { Trans } from '@/context/LanguageContext';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [allBatches, allMotherPalms, reviews, allYouTubeVideos] = await Promise.all([
    DataStore.getBatchesAsync(),
    DataStore.getParentPalmsAsync(),
    DataStore.getReviewsAsync(),
    DataStore.getYouTubeVideosAsync(),
  ]);
  const visibleBatches = allBatches.filter(b => b.isVisible !== false);
  const currentBatch = visibleBatches.find(b => (b.availableQuantity ?? 0) > 0 && b.status !== 'COMING_SOON') || visibleBatches[0];
  const visibleMotherPalms = allMotherPalms.filter(p => p.isVisible !== false);
  const initialYouTubeVideos = allYouTubeVideos.filter(v => v.isVisible !== false);

  const batches = visibleBatches;
  const motherPalms = visibleMotherPalms;
  const totalMotherTreesCount = visibleMotherPalms.reduce((sum, p) => sum + (Math.max(1, Number(p.treeCount) || 1)), 0);

  const availableBatches = visibleBatches.filter(b => (b.availableQuantity ?? 0) > 0 && b.status !== 'SOLD_OUT');
  const sortedBatches = [...(availableBatches.length > 0 ? availableBatches : visibleBatches)].sort((a, b) => {
    const dateA = new Date(a.seededDate || a.harvestDate || 0).getTime();
    const dateB = new Date(b.seededDate || b.harvestDate || 0).getTime();
    return dateA - dateB;
  });
  const oldestAvailableBatch = sortedBatches[0];
  const oldestBatchRate = oldestAvailableBatch?.price ?? 150;
  const oldestBatchCode = oldestAvailableBatch?.batchCode;

  const benefits = [
    {
      index: '01',
      icon: 'bi-shield-shaded',
      iconBg: 'rgba(10, 110, 78, 0.1)',
      iconColor: '#0a6e4e',
      enTitle: 'High Drought Resilience',
      taTitle: 'வறட்சியை தாங்கும் அதீத திறன்',
      enDesc: 'Deep vertical taproot system adapted to fluctuating coastal water tables and prolonged dry seasons.',
      taDesc: 'ஆழமான வேரமைப்பு நிலத்தடி நீர் மட்டம் குறையும் கோடை காலங்களிலும் வறட்சியை எளிதில் தாங்கி நிலைத்து நிற்கிறது.'
    },
    {
      index: '02',
      icon: 'bi-droplet-half',
      iconBg: 'rgba(217, 119, 6, 0.12)',
      iconColor: '#d97706',
      enTitle: 'Superior Copra & Oil',
      taTitle: 'அதிக கொப்பரை & தரமான எண்ணெய்',
      enDesc: 'Yields 170g+ copra per nut with an oil content exceeding 68%, commanding premium market prices.',
      taDesc: 'ஒரு காய்க்கு 170 கிராமுக்கு மேல் பருப்பு மற்றும் 68% க்கும் அதிகமான உயர்தர எண்ணெய் அளவு கிடைக்கிறது.'
    },
    {
      index: '03',
      icon: 'bi-wind',
      iconBg: 'rgba(37, 99, 235, 0.1)',
      iconColor: '#2563eb',
      enTitle: 'Wind & Storm Stability',
      taTitle: 'புயல் & காற்றை தாங்கும் வலிமை',
      enDesc: 'Thick trunk bole base circumference protects against coastal cyclone winds and root uprooting.',
      taDesc: 'கடற்கரை காற்று மற்றும் பலத்த சூறாவளியையும் தாங்கி உறுதியாக நிற்கும் நெகிழ்வான பலமான தண்டுப்பகுதி.'
    },
    {
      index: '04',
      icon: 'bi-award-fill',
      iconBg: 'rgba(10, 110, 78, 0.1)',
      iconColor: '#0a6e4e',
      enTitle: 'GI Authenticity Certificate',
      taTitle: 'புவிசார் குறியீடு சான்றிதழ்',
      enDesc: 'Every consignment is accompanied by our farm provenance verification seal and batch traceability.',
      taDesc: 'ஒவ்வொரு கன்று பார்சலுடனும் எங்களின் நேரடி பண்ணை பாரம்பரிய சான்றிதழ் இணைக்கப்படும்.'
    }
  ];

  return (
    <>
      {/* 1. EDITORIAL HERO SECTION */}
      <section
        className="position-relative text-white py-5 overflow-hidden border-bottom border-success border-opacity-25"
        style={{ minHeight: '78vh', display: 'flex', alignItems: 'center' }}
      >
        <HeroVideo />

        <div 
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            zIndex: 1,
            background: 'radial-gradient(ellipse 75% 55% at 50% 20%, rgba(16, 185, 129, 0.14) 0%, transparent 70%), linear-gradient(180deg, rgba(2, 26, 18, 0.86) 0%, rgba(3, 27, 19, 0.72) 50%, rgba(2, 18, 12, 0.95) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container position-relative py-4 py-md-5" style={{ zIndex: 2 }}>
          <div className="row align-items-center justify-content-center text-center">
            <div className="col-lg-10">
              
              {/* Single Clean Eyebrow Pill */}
              <div className="mb-3">
                <span className="badge-gi-pill shadow-sm">
                  <i className="bi bi-patch-check-fill text-warning"></i>
                  <Trans en="GOVT. GI-TAGGED CULTIVAR · KANYAKUMARI, INDIA" ta="மத்திய அரசு புவிசார் குறியீடு (GI Tag) பெற்றது · கன்னியாகுமரி" />
                </span>
              </div>

              {/* Clean, High-Contrast Headline */}
              <h1 className="fw-extrabold mb-3 text-white tracking-tight font-heading" style={{ fontSize: 'clamp(2.2rem, 4.8vw, 3.75rem)', lineHeight: 1.12 }}>
                <Trans en="Authentic " ta="பாரம்பரிய " />
                <span className="text-gradient-emerald"><Trans en="Eathamozhi Tall" ta="ஈத்தாமொழி நெட்டை" /></span>
                <span className="d-block"><Trans en="Coconut Seedlings & Saplings" ta="தென்னங்கன்றுகள் & நாற்றுகள்" /></span>
              </h1>

              <p className="lead text-light opacity-90 mb-4 mx-auto lh-lg" style={{ maxWidth: '720px', fontSize: '1.08rem' }}>
                <Trans 
                  en="100% farm-raised seedlings from our ancestral grove in Kanyakumari — with full mother tree traceability, live nursery batch inventory, and secure pan-India delivery." 
                  ta="கன்னியாகுமரி மாவட்டம் ஈத்தாமொழி பாரம்பரிய பண்ணையிலிருந்து நேரடியாக உயர்தர புவிசார் குறியீடு பெற்ற தென்னங்கன்றுகள் — 100% தாய் மர பாரம்பரிய உத்தரவாதம் மற்றும் நேரடி விநியோகம்."
                />
              </p>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 mb-5">
                <Link href="/batches" className="btn-emerald text-decoration-none px-4 py-3 fs-6">
                  <i className="bi bi-grid-fill"></i>
                  <Trans en={`View Live Batches (${batches.length})`} ta={`நேரடி நாற்றுகளை காண்க (${batches.length})`} />
                </Link>
                <Link href="/farm" className="btn-glass text-decoration-none px-4 py-3 fs-6">
                  <i className="bi bi-tree"></i>
                  <Trans en="Trace Mother Trees" ta="தாய் மரங்களை காண" />
                </Link>
                <a 
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_FARM_WHATSAPP || '919486880641'}?text=Hello%20Eathamozhi%20Farm,%20I%20want%20to%20inquire%20about%20coconut%20seedlings%20and%20saplings`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass text-decoration-none px-4 py-3 fs-6"
                  style={{ borderColor: 'rgba(74, 222, 128, 0.38)', color: '#86efac' }}
                >
                  <i className="bi bi-whatsapp"></i> <Trans en="WhatsApp Us" ta="வாட்ஸ்அப்" />
                </a>
              </div>

              {/* Unified Architectural Trust Metrics Strip */}
              <div className="hero-stats-shell mb-3">
                <div className="hero-stats-grid">
                  <div className="hero-stat-item">
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2 text-warning"
                      style={{
                        width: '42px',
                        height: '42px',
                        background: 'rgba(245, 158, 11, 0.14)',
                        border: '1px solid rgba(251, 191, 36, 0.32)'
                      }}
                    >
                      <i className="bi bi-clock-history fs-5"></i>
                    </span>
                    <span className="fs-2 fw-extrabold text-gradient-gold d-block tabular-nums lh-1 mb-2">80+</span>
                    <span className="text-light opacity-80 text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.09em', lineHeight: 1.35 }}>
                      <Trans en="Years Ancestral Grove" ta="ஆண்டுகள் பாரம்பரிய தோப்பு" />
                    </span>
                  </div>
                  <div className="hero-stat-item">
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
                      style={{
                        width: '42px',
                        height: '42px',
                        color: '#6ee7b7',
                        background: 'rgba(16, 185, 129, 0.14)',
                        border: '1px solid rgba(52, 211, 153, 0.32)'
                      }}
                    >
                      <i className="bi bi-patch-check-fill fs-5"></i>
                    </span>
                    <span className="fs-2 fw-extrabold text-gradient-emerald d-block tabular-nums lh-1 mb-2">100%</span>
                    <span className="text-light opacity-80 text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.09em', lineHeight: 1.35 }}>
                      <Trans en="Farm-Grown Seedlings" ta="சொந்த பண்ணை நாற்றுகள்" />
                    </span>
                  </div>
                  <div className="hero-stat-item">
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2 text-white"
                      style={{
                        width: '42px',
                        height: '42px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.24)'
                      }}
                    >
                      <CoconutPalmIcon size={21} />
                    </span>
                    <span className="fs-2 fw-extrabold text-white d-block tabular-nums lh-1 mb-2">{totalMotherTreesCount}+</span>
                    <span className="text-light opacity-80 text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.09em', lineHeight: 1.35 }}>
                      <Trans en="Verified Mother Trees" ta="சான்றளிக்கப்பட்ட தாய் மரங்கள்" />
                    </span>
                  </div>
                  <div className="hero-stat-item">
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center mb-2"
                      style={{
                        width: '42px',
                        height: '42px',
                        color: '#6ee7b7',
                        background: 'rgba(16, 185, 129, 0.14)',
                        border: '1px solid rgba(52, 211, 153, 0.32)'
                      }}
                    >
                      <i className="bi bi-shield-check fs-5"></i>
                    </span>
                    <span className="fs-2 fw-extrabold text-gradient-emerald d-block tabular-nums lh-1 mb-2">100%</span>
                    <span className="text-light opacity-80 text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.09em', lineHeight: 1.35 }}>
                      <Trans en="Transparent Live Stock" ta="நேரடி வெளிப்படையான இருப்பு" />
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL-TIME LIVE STOCK TERMINAL CARD */}
      <LiveStockTerminal initialBatch={currentBatch} initialBatches={batches} />

      {/* 3. INTERACTIVE COCONUT GROVE PLANTING CALCULATOR */}
      <section className="py-5 surface-warm-white border-top border-bottom">
        <div className="container py-2">
          <div className="text-center mb-4">
            <span className="badge-farm-pill mb-2">
              <i className="bi bi-compass-fill"></i> <Trans en="GROVE PLANNING ENGINE" ta="தோட்ட திட்டமிடல் கால்குலேட்டர்" />
            </span>
            <h2 className="fw-bold text-dark font-heading display-6"><Trans en="Plan Your Coconut Plantation" ta="உங்கள் தென்னந்தோப்பை திட்டமிடுங்கள்" /></h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '640px' }}>
              <Trans 
                en="Estimate spacing, required sapling count, and total investment for your acreage in seconds." 
                ta="உங்கள் நிலப்பரப்பிற்கு தேவையான தென்னங்கன்றுகளின் எண்ணிக்கை, நடவு இடைவெளி மற்றும் மதிப்பீட்டை உடனே கணக்கிடுங்கள்." 
              />
            </p>
          </div>

          <PlantingCalculator initialRate={oldestBatchRate} oldestBatchCode={oldestBatchCode} />
        </div>
      </section>

      {/* 4. MOTHER PALM TRACEABILITY SECTION */}
      <section className="py-5 surface-ivory">
        <div className="container py-2">
          <div className="text-center mb-5">
            <span className="badge-gi-pill mb-2">
              <CoconutPalmIcon size={14} /> <Trans en="MOTHER TREE REGISTRY" ta="தாய் மரங்கள் பதிவு" />
            </span>
            <h2 className="fw-bold text-dark font-heading display-6"><Trans en="Verified Mother Trees (Pedigree Origin)" ta="சான்றளிக்கப்பட்ட தாய் மரங்கள் (பாரம்பரியம்)" /></h2>
            <p className="text-muted mx-auto" style={{ maxWidth: '680px' }}>
              <Trans 
                en="Every sapling is harvested directly from verified mother palms monitored for decades in our own grove. We never source from untraceable commercial intermediaries." 
                ta="ஒவ்வொரு தென்னங்கன்றும் எங்களின் சொந்த தோப்பில் பல தசாப்தங்களாக கண்காணிக்கப்படும் சிறந்த தாய் மரங்களிலிருந்து மட்டுமே பெறப்படுகிறது." 
              />
            </p>
          </div>

          <div className="row g-4">
            {motherPalms.length === 0 ? (
              <div className="col-12 text-center py-5">
                <i className="bi bi-tree text-muted fs-1 mb-2 d-block"></i>
                <p className="text-muted mb-0">Mother Trees are being documented in the farm registry.</p>
              </div>
            ) : (
              motherPalms.slice(0, 4).map(palm => (
                <div key={palm.id} className="col-md-6 col-lg-3">
                  <div className="card-botanical h-100 overflow-hidden d-flex flex-column">
                    <div className="position-relative" style={{ height: '210px' }}>
                      <ImageCarousel 
                        images={palm.images && palm.images.length > 0 ? palm.images : ['/images/placeholder.png']} 
                        title={palm.name} 
                        subtitle={`${palm.code} • ${formatApproximateAge(palm.age)}`}
                        carouselId={`home-palm-${palm.code}`} 
                        height="210px" 
                        showThumbnails={false} 
                        objectFit="cover"
                        videoUrl={palm.youtubeVideoUrl}
                        videoId={palm.youtubeVideoId}
                        videoPosition={palm.youtubeVideoPosition || 1}
                      />
                      <div 
                        className="position-absolute top-0 start-0 end-0 m-2 d-flex justify-content-between align-items-start gap-1" 
                        style={{ pointerEvents: 'none', zIndex: 4 }}
                      >
                        <span className="badge rounded-pill bg-dark bg-opacity-75 font-monospace shadow-sm px-2 py-1">{palm.code}</span>
                        <span className="badge rounded-pill bg-warning text-dark fw-bold shadow-sm px-2 py-1">{formatApproximateAge(palm.age)}</span>
                      </div>
                    </div>

                    <div className="card-body p-3 p-md-4 d-flex flex-column justify-content-between flex-grow-1">
                      <div>
                        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                          <span className="badge rounded-pill bg-success-subtle text-success border border-success border-opacity-25 extra-small fw-semibold">
                            {palm.healthStatus.split(' ')[0]}
                          </span>
                          {palm.treeCount && palm.treeCount > 1 && (
                            <span className="extra-small fw-bold text-success">
                              <i className="bi bi-tree-fill me-1"></i>{palm.treeCount} Trees
                            </span>
                          )}
                        </div>
                        <h6 className="fw-bold text-dark mb-2 font-heading">{palm.name}</h6>
                        <p className="extra-small text-secondary mb-2 line-clamp-2">
                          {palm.yieldHistory}
                        </p>
                        <p className="extra-small text-secondary mb-3 line-clamp-2">
                          <i className="bi bi-droplet-half text-warning me-1"></i>{palm.nutCharacteristics}
                        </p>
                      </div>

                      <Link 
                        href={`/parent-palm/${palm.code}`} 
                        className="btn btn-outline-success btn-sm w-100 fw-semibold rounded-3 py-2"
                      >
                        <Trans en="Inspect Full Profile" ta="முழு விவரம் காண்க" /> <i className="bi bi-arrow-right ms-1"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {motherPalms.length > 0 && (
            <div className="text-center mt-4 pt-2">
              <Link href="/farm" className="btn btn-dark px-4 py-2 rounded-pill fw-semibold shadow-sm">
                <Trans en={`Explore All ${totalMotherTreesCount} Verified Mother Trees`} ta={`அனைத்து ${totalMotherTreesCount} தாய் மரங்களையும் காண்க`} /> <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 5. WHY EATHAMOZHI TALL? (GI BENEFITS) */}
      <section className="py-5 surface-warm-white border-top border-bottom">
        <div className="container py-3">
          <div className="text-center mb-5">
            <span className="badge-gi-pill mb-2"><Trans en="PROVEN PERFORMANCE" ta="உறுதிப்படுத்தப்பட்ட மகசூல்" /></span>
            <h2 className="fw-bold text-dark font-heading display-6"><Trans en="Why Farmers Choose Eathamozhi Tall" ta="விவசாயிகள் ஏன் ஈத்தாமொழி நெட்டையை தேர்வு செய்கிறார்கள்?" /></h2>
            <p className="text-muted"><Trans en="Unique agronomic traits of mainland India's only GI-Tagged coconut" ta="இந்திய நிலப்பரப்பின் ஒரே புவிசார் குறியீடு பெற்ற ஈத்தாமொழி தென்னையின் சிறப்புகள்" /></p>
          </div>

          <div className="row g-4">
            {benefits.map((b) => (
              <div key={b.index} className="col-md-6 col-lg-3">
                <div className="card-botanical p-4 h-100 d-flex flex-column">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div
                      className="rounded-3 d-inline-flex align-items-center justify-content-center"
                      style={{ width: '50px', height: '50px', background: b.iconBg, color: b.iconColor }}
                    >
                      <i className={`bi ${b.icon} fs-4`}></i>
                    </div>
                    <span className="font-monospace fw-bold text-muted opacity-50 small">{b.index}</span>
                  </div>
                  <h5 className="fw-bold text-dark mb-2 font-heading"><Trans en={b.enTitle} ta={b.taTitle} /></h5>
                  <p className="text-secondary small mb-0 lh-lg">
                    <Trans en={b.enDesc} ta={b.taDesc} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VERIFIED FARMER REVIEWS */}
      <section className="py-5 surface-ivory">
        <div className="container py-2">
          <div className="text-center mb-5">
            <span className="badge-farm-pill mb-2"><Trans en="FARMER TESTIMONIALS" ta="விவசாயிகளின் நற்சான்றிதழ்கள்" /></span>
            <h2 className="fw-bold text-dark font-heading display-6"><Trans en="Trusted by Farmers Across South India" ta="தென்னிந்திய விவசாயிகளின் நம்பிக்கையைப் பெற்றது" /></h2>
            <p className="text-muted"><Trans en="Real feedback from plantation owners who planted our Eathamozhi batches" ta="எங்கள் ஈத்தாமொழி நெட்டை கன்றுகளை நட்ட விவசாயிகளின் நேரடி அனுபவம்" /></p>
          </div>

          <div className="row g-4">
            {reviews.length === 0 ? (
              <div className="col-12 text-center py-4 text-muted">
                <i className="bi bi-chat-heart text-muted fs-2 mb-2 d-block"></i>
                <p className="mb-0"><Trans en="Verified farmer reviews will be posted as plantation consignments are harvested." ta="விவசாயிகளின் கருத்துக்கள் விரைவில் புதுப்பிக்கப்படும்." /></p>
              </div>
            ) : (
              reviews.map(rev => (
                <div key={rev.id} className="col-md-6">
                  <div className="card-botanical p-4 h-100 d-flex flex-column justify-content-between position-relative">
                    <div>
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                        <div className="d-flex align-items-center gap-3">
                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                            style={{ width: '42px', height: '42px', background: 'rgba(10, 110, 78, 0.12)', color: '#0a6e4e' }}
                          >
                            {rev.customerName ? rev.customerName.charAt(0).toUpperCase() : 'F'}
                          </div>
                          <div>
                            <h5 className="fw-bold text-dark mb-0 font-heading fs-6">{rev.customerName}</h5>
                            <small className="text-muted"><i className="bi bi-geo-alt-fill text-danger me-1"></i> {rev.location}</small>
                          </div>
                        </div>
                        <span className="badge rounded-pill bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-2 py-1 extra-small">
                          <i className="bi bi-check-circle-fill me-1"></i> <Trans en="Verified Buyer" ta="சான்றளிக்கப்பட்ட வாடிக்கையாளர்" /> ({rev.quantity})
                        </span>
                      </div>

                      <div className="text-warning mb-2 small">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <i key={i} className="bi bi-star-fill me-1"></i>
                        ))}
                      </div>

                      <p className="text-secondary small mb-3 lh-lg">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center border-top pt-3 text-muted extra-small">
                      <span>
                        Batch:{' '}
                        <Link href={`/batches/${rev.batchCode}`} className="fw-bold text-success text-decoration-none hover-underline font-monospace">
                          {rev.batchCode}
                        </Link>
                      </span>
                      <span>Planted: <strong className="text-dark">{rev.date}</strong></span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 6.5 YOUTUBE FARM VIDEOS & HARVEST TOURS */}
      <YouTubeSection initialVideos={initialYouTubeVideos} />

      {/* 7. CALL TO ACTION BANNER */}
      <section
        className="py-5 text-white text-center position-relative overflow-hidden"
        style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 0%, rgba(16, 185, 129, 0.2) 0%, transparent 70%), linear-gradient(135deg, #021f15 0%, #063b28 100%)' }}
      >
        <div className="container py-4 position-relative z-1">
          <span className="badge-gi-pill mb-3"><Trans en="LIMITED SEASONAL HARVEST" ta="பருவகால நேரடி உற்பத்தி" /></span>
          <h2 className="display-5 fw-bold mb-3 font-heading"><Trans en="Ready to Plant an Authentic Eathamozhi Grove?" ta="பாரம்பரிய ஈத்தாமொழி தென்னந்தோப்பை நடவு செய்ய தயாரா?" /></h2>
          <p className="lead opacity-90 mx-auto mb-4" style={{ maxWidth: '640px' }}>
            <Trans 
              en="Pre-book your required saplings directly from upcoming verified batches or request custom crate logistics." 
              ta="உங்களுக்கு தேவையான தரமான தென்னங்கன்றுகளை நேரடியாக முன்பதிவு செய்து பாதுகாப்பான பார்சலில் பெற்றிடுங்கள்." 
            />
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link href="/batches" className="btn-gold px-4 py-3 fs-6 text-decoration-none">
              <i className="bi bi-bag-check-fill"></i> <Trans en="View Available Batches Now" ta="கிடைக்கும் நாற்றுகளை காண்க" />
            </Link>
            <a 
              href={`https://wa.me/${process.env.NEXT_PUBLIC_FARM_WHATSAPP || '919486880641'}?text=Hello,%20I%20want%20to%20place%20an%20order%20for%20Eathamozhi%20coconut%20seedlings%20and%20saplings`}
              target="_blank" 
              rel="noreferrer"
              className="btn-glass px-4 py-3 fs-6 text-decoration-none fw-bold"
            >
              <i className="bi bi-whatsapp text-success"></i> <Trans en="Speak with Farm Manager" ta="பண்ணை மேலாளருடன் பேச" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
