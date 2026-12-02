import Link from 'next/link';

export default function AboutEathamozhiPage() {
  return (
    <>
      <section className="hero-ambient-mesh text-white py-5 position-relative overflow-hidden border-bottom border-success border-opacity-25 text-center">
        <div className="container position-relative py-4">
          <span className="badge-gi-pill mb-2">
            <i className="bi bi-award-fill"></i> CULTIVAR HERITAGE
          </span>
          <h1 className="display-4 fw-bold font-heading mb-2">What is Eathamozhi Coconut?</h1>
          <p className="lead mx-auto opacity-90" style={{ maxWidth: '750px' }}>
            A comprehensive educational overview of the traditional Eathamozhi coconut cultivar, its nut characteristics, and cultivation practices.
          </p>
        </div>
      </section>

      <section className="py-5 surface-ivory">
        <div className="container" style={{ maxWidth: '960px' }}>
          
          {/* Transparency Notice */}
          <div className="card-botanical p-4 mb-5 border-start border-info border-4 bg-white">
            <h5 className="fw-bold text-dark mb-2 font-heading"><i className="bi bi-info-circle-fill text-info me-2"></i> Our Transparency Commitment</h5>
            <p className="mb-0 small text-secondary lh-lg">
              We carefully distinguish between <strong>officially documented agricultural data</strong> and our <strong>own 40+ years of farm observation experience</strong> on our land in Kanyakumari.
            </p>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div className="card-botanical h-100 p-4 bg-white">
                <h4 className="fw-bold text-success mb-3 font-heading"><i className="bi bi-journal-text me-2"></i> Documented Characteristics</h4>
                <ul className="list-unstyled text-secondary small d-flex flex-column gap-3 mb-0 lh-lg">
                  <li>
                    <strong className="text-dark">Growth Habit:</strong> Tall cultivar with heavy canopy, broad trunk collar, and high wind resistance.
                  </li>
                  <li>
                    <strong className="text-dark">Bearing Time:</strong> Begins initial flowering within 5 to 6 years of field planting.
                  </li>
                  <li>
                    <strong className="text-dark">Copra &amp; Oil:</strong> High copra weight with superior oil content around 66–68%.
                  </li>
                  <li>
                    <strong className="text-dark">Nut Color:</strong> Distinct green to yellowish-brown husk with thick fibrous outer layer protecting seednuts during storage.
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card-botanical h-100 p-4 bg-white border-start border-success border-4">
                <h4 className="fw-bold text-dark mb-3 font-heading"><i className="bi bi-eye-fill me-2 text-warning"></i> Based On Our Farm Experience</h4>
                <ul className="list-unstyled text-secondary small d-flex flex-column gap-3 mb-0 lh-lg">
                  <li>
                    <em>&ldquo;In our farm soil, mother palms given organic neem-cake &amp; wood-ash compost consistently deliver exceptional year-round yields.&rdquo;</em>
                  </li>
                  <li>
                    <em>&ldquo;We observe seednuts harvested between December and March achieve over 92% farm germination rate within 120 days.&rdquo;</em>
                  </li>
                  <li>
                    <em>&ldquo;Coastal salt breezes enhance tender water sweetness (averaging 350ml sweet water per nut).&rdquo;</em>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Seedling Selection Guide */}
          <div
            className="rounded-4 p-4 p-md-5 mb-5 text-white position-relative overflow-hidden"
            style={{ background: 'radial-gradient(ellipse 80% 70% at 85% 0%, rgba(16, 185, 129, 0.25) 0%, transparent 65%), linear-gradient(135deg, #032217 0%, #0a6e4e 100%)', boxShadow: 'var(--shadow-lg)' }}
          >
            <h3 className="fw-bold mb-2 font-heading"><i className="bi bi-check2-circle me-2 text-warning"></i> How We Select Seednuts &amp; Saplings</h3>
            <p className="opacity-90 mb-4">
              Not every nut becomes a sapling. Our strict 4-point farm inspection filter:
            </p>
            <div className="row g-3">
              <div className="col-md-3 col-6">
                <div className="bg-white text-dark p-3 rounded-4 text-center h-100 shadow-sm">
                  <span className="badge rounded-pill bg-success-subtle text-success mb-2 font-monospace">01</span>
                  <h6 className="fw-bold text-success font-heading">Age Filter</h6>
                  <small className="text-muted">Mother palm must be 50+ years old with recorded high yield history.</small>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="bg-white text-dark p-3 rounded-4 text-center h-100 shadow-sm">
                  <span className="badge rounded-pill bg-success-subtle text-success mb-2 font-monospace">02</span>
                  <h6 className="fw-bold text-success font-heading">Harvest Season</h6>
                  <small className="text-muted">Harvested only when fully mature (12-month old nuts) during peak season.</small>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="bg-white text-dark p-3 rounded-4 text-center h-100 shadow-sm">
                  <span className="badge rounded-pill bg-success-subtle text-success mb-2 font-monospace">03</span>
                  <h6 className="fw-bold text-success font-heading">Vigor Testing</h6>
                  <small className="text-muted">Early germinating sprouts rejected if collars show thin trunk girth.</small>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="bg-white text-dark p-3 rounded-4 text-center h-100 shadow-sm">
                  <span className="badge rounded-pill bg-success-subtle text-success mb-2 font-monospace">04</span>
                  <h6 className="fw-bold text-success font-heading">Health Check</h6>
                  <small className="text-muted">Roots &amp; fronds inspected for pest resistance before batch delivery.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/batches" className="btn-emerald px-5 py-3 fs-6 text-decoration-none">
              Explore Live Eathamozhi Batches <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
