import Link from 'next/link';
import { DataStore } from '@/lib/dataStore';
import FaqClient from '@/components/FaqClient';

export default function FAQPage() {
  const faqs = DataStore.getFaqs();

  return (
    <>
      <section className="hero-ambient-mesh text-white py-5 position-relative overflow-hidden border-bottom border-success border-opacity-25 text-center">
        <div className="container position-relative py-3">
          <span className="badge-gi-pill mb-2">
            <i className="bi bi-patch-question-fill"></i> HELP &amp; ANSWERS
          </span>
          <h1 className="display-4 fw-bold font-heading mb-2">Frequently Asked Questions</h1>
          <p className="lead mx-auto opacity-90" style={{ maxWidth: '650px' }}>
            Clear answers regarding our farm origin, batch booking, shipping, and delivery.
          </p>
        </div>
      </section>

      <section className="py-5 surface-ivory">
        <div className="container" style={{ maxWidth: '860px' }}>
          <FaqClient faqs={faqs} />

          <div className="card-botanical p-4 text-center mt-5 bg-white">
            <h5 className="fw-bold text-dark mb-1 font-heading">Have a question not listed here?</h5>
            <p className="text-muted small mb-3">Our farm office team is happy to answer questions about batches, logistics, or planting.</p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link href="/contact" className="btn btn-outline-success fw-bold rounded-pill px-4">
                Contact Us
              </Link>
              <a href="https://wa.me/919486880641" target="_blank" rel="noreferrer" className="btn-emerald text-decoration-none rounded-pill px-4">
                <i className="bi bi-whatsapp"></i> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
