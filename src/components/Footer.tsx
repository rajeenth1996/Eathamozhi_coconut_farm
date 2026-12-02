'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';

interface FooterProps {
  farmPhone?: string;
  farmWhatsApp?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  instagramUrl?: string;
}

export default function Footer({
  farmPhone = '+91 94868 80641',
  farmWhatsApp = '919486880641',
  facebookUrl = 'https://www.facebook.com/share/1Fg7jUCXNM/',
  youtubeUrl = 'https://youtube.com/@eathamozhicoconutfarm?si=DerFz4Uxlf_eW8LD',
  instagramUrl = 'https://www.instagram.com/eathamozhi_coconut_farm?xtok=MTFhaHJwdXk5Nzhleg==',
}: FooterProps) {
  const { t, isTamil } = useLanguage();

  return (
    <footer 
      className="text-white pt-5 pb-4 border-top border-success border-opacity-25 position-relative overflow-hidden no-print" 
      style={{ background: 'radial-gradient(ellipse 70% 50% at 15% 0%, rgba(16, 185, 129, 0.08) 0%, transparent 70%), linear-gradient(180deg, #032217 0%, #01130d 100%)' }}
    >
      <div className="container pt-2">
        <div className="row g-4 g-lg-5">
          
          {/* Brand Summary & Trust Badges */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div 
                className="text-white rounded-3 d-flex align-items-center justify-content-center shadow-sm" 
                style={{
                  width: '42px',
                  height: '42px',
                  background: 'linear-gradient(135deg, #0a6e4e 0%, #10b981 100%)',
                  border: '1px solid rgba(110, 231, 183, 0.35)'
                }}
              >
                <i className="bi bi-tree-fill fs-5"></i>
              </div>
              <div>
                <h5 className="text-white fw-bold mb-0 font-heading">Eathamozhi Coconut Farm</h5>
                <small className="extra-small fw-semibold tracking-wider" style={{ color: '#6ee7b7', fontSize: '0.7rem' }}>
                  {isTamil ? 'புவிசார் குறியீடு பெற்ற நெட்டை ரகம்' : 'GI-TAGGED TALL CULTIVAR'}
                </small>
              </div>
            </div>

            <p className="text-light opacity-75 small mb-3 lh-lg">
              {t('footer.brand_desc')}
            </p>

            <div className="d-flex flex-wrap gap-2 mb-4">
              <span className="badge-gi-pill extra-small">
                <i className="bi bi-award-fill"></i> {t('footer.gi_certified')}
              </span>
              <span className="badge-farm-pill extra-small">
                <i className="bi bi-shield-check"></i> {t('footer.own_grove')}
              </span>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <a 
                href={`https://wa.me/${farmWhatsApp}`} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-sm rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-2 text-decoration-none transition-all"
                style={{
                  background: 'rgba(34, 197, 94, 0.12)',
                  border: '1px solid rgba(74, 222, 128, 0.35)',
                  color: '#86efac'
                }}
              >
                <i className="bi bi-whatsapp"></i>
                <span>WhatsApp: {farmPhone}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-lg-2 col-6">
            <h6 className="text-uppercase fw-bold extra-small tracking-wider mb-3" style={{ color: '#6ee7b7' }}>
              {t('footer.explore')}
            </h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link href="/" className="footer-nav-link">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/batches" className="footer-nav-link">
                  {t('nav.batches')}
                </Link>
              </li>
              <li>
                <Link href="/farm" className="footer-nav-link">
                  {t('nav.motherTrees')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="footer-nav-link">
                  {t('nav.giHeritage')}
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="footer-nav-link">
                  {t('nav.reviews')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="col-lg-3 col-6">
            <h6 className="text-uppercase fw-bold extra-small tracking-wider mb-3" style={{ color: '#6ee7b7' }}>
              {t('footer.farmer_care')}
            </h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link href="/tracking" className="footer-nav-link">
                  {isTamil ? 'ஆர்டர் பார்சல் கண்காணிப்பு' : 'Track Consignment'}
                </Link>
              </li>
              <li>
                <Link href="/guide" className="footer-nav-link">
                  {isTamil ? 'தென்னை நடவு முறை வழிகாட்டி' : 'Coconut Planting Guide'}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="footer-nav-link">
                  {isTamil ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'Frequently Asked Questions'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-nav-link">
                  {isTamil ? 'பண்ணை அலுவலக தொடர்பு' : 'Contact Farm Office'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Farm Address, Social Links & Language Selector */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-uppercase fw-bold extra-small tracking-wider mb-3" style={{ color: '#6ee7b7' }}>
              {t('footer.farm_location')}
            </h6>
            <p className="text-light opacity-75 small mb-2 d-flex align-items-start gap-2">
              <i className="bi bi-geo-alt-fill text-warning mt-1 flex-shrink-0"></i>
              <span>
                {isTamil 
                  ? 'ஈத்தாமொழி கிராமம், அகஸ்தீஸ்வரம் வட்டம், கன்னியாகுமரி மாவட்டம், தமிழ்நாடு – 629501' 
                  : 'Eathamozhi Village, Agastheeswaram Taluk, Kanyakumari District, Tamil Nadu – 629501'}
              </span>
            </p>
            <p className="text-light opacity-75 small mb-3 d-flex align-items-center gap-2">
              <i className="bi bi-telephone-fill text-success"></i>
              <span className="tabular-nums">{farmPhone}</span>
            </p>

            {/* Language Switcher in Footer */}
            <div className="mt-3 pt-3 border-top border-white border-opacity-10 mb-3">
              <div className="d-flex align-items-center justify-content-between gap-2">
                <span className="text-uppercase fw-bold extra-small tracking-wider" style={{ color: '#6ee7b7' }}>
                  <i className="bi bi-translate text-warning me-1"></i> {t('lang.current_label')}
                </span>
                <LanguageToggle size="sm" />
              </div>
            </div>

            {/* Social Links from .env */}
            <div className="pt-3 border-top border-white border-opacity-10">
              <span className="text-uppercase fw-bold extra-small tracking-wider d-block mb-2" style={{ color: '#6ee7b7' }}>
                <i className="bi bi-patch-check-fill text-warning me-1"></i> {t('footer.connect_socials')}
              </span>
              <div className="d-flex align-items-center gap-2">
                <a 
                  href={facebookUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="footer-social-btn facebook"
                  title="Follow Eathamozhi Coconut Farm on Facebook"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a 
                  href={instagramUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="footer-social-btn instagram"
                  title="Follow Eathamozhi Coconut Farm on Instagram"
                  aria-label="Instagram"
                >
                  <i className="bi bi-instagram"></i>
                </a>
                <a 
                  href={youtubeUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="footer-social-btn youtube"
                  title="Watch Eathamozhi Coconut Farm on YouTube"
                  aria-label="YouTube"
                >
                  <i className="bi bi-youtube"></i>
                </a>
              </div>
            </div>
          </div>

        </div>

        <hr className="my-4 border-white border-opacity-10" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-light opacity-75 extra-small gap-2">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} Eathamozhi Coconut Farm. {t('footer.rights')}
          </p>
          <span className="badge rounded-pill px-3 py-2 fw-semibold" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#e2e8f0' }}>
            <i className="bi bi-truck me-1 text-success"></i> {t('footer.freight')}
          </span>
        </div>

      </div>
    </footer>
  );
}
