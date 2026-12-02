'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';
import CoconutPalmIcon from '@/components/CoconutPalmIcon';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { t, isTamil } = useLanguage();

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.batches'), href: '/batches', live: true },
    { name: t('nav.motherTrees'), href: '/farm' },
    { name: t('nav.giHeritage'), href: '/about' },
    { name: t('nav.guide'), href: '/guide' },
    { name: t('nav.reviews'), href: '/reviews' },
    { name: t('nav.tracking'), href: '/tracking' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Desktop & Tablet Navigation */}
      <header className="sticky-top z-3 glass-nav py-2 transition-all no-print w-100 overflow-hidden">
        <div className="container-fluid px-3 px-lg-4 mx-auto" style={{ maxWidth: '1400px' }}>
          <div className="d-flex align-items-center justify-content-between gap-2 min-w-0">
            
            {/* Brand Wordmark & Heritage Tag */}
            <Link 
              href="/" 
              className="d-flex flex-column text-decoration-none text-light py-1 flex-shrink-0"
              onClick={() => setIsOpen(false)}
            >
              <span className="fw-extrabold fs-5 text-white d-block lh-1 font-heading tracking-tight">
                Eathamozhi
              </span>
              <span
                className="text-uppercase tracking-wider d-block mt-1 text-nowrap"
                style={{ color: '#6ee7b7', fontSize: isTamil ? '0.58rem' : '0.64rem', fontWeight: 700 }}
              >
                {t('nav.brandSubtitle')}
              </span>
            </Link>

            {/* Desktop Navigation Links (xl+ for EN, xxl+ for wider Tamil labels to prevent overlap) */}
            <nav
              className={`d-none ${isTamil ? 'd-xxl-flex' : 'd-xl-flex'} align-items-center gap-1 p-1 rounded-pill`}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                minWidth: 0
              }}
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link 
                    key={link.href}
                    href={link.href}
                    className={`${isTamil ? 'px-2' : 'px-2 px-xxl-3'} py-1 rounded-pill text-decoration-none fw-semibold transition-all d-inline-flex align-items-center gap-1 text-nowrap`}
                    style={{
                      fontSize: isTamil ? '0.78rem' : '0.84rem',
                      ...(active
                        ? {
                            color: '#ffffff',
                            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.32), rgba(10, 110, 78, 0.55))',
                            border: '1px solid rgba(52, 211, 153, 0.45)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                          }
                        : {
                            color: 'rgba(241, 245, 249, 0.84)',
                            border: '1px solid transparent',
                            background: 'transparent'
                          })
                    }}
                  >
                    {link.live && (
                      <span
                        className="rounded-circle d-inline-block flex-shrink-0"
                        style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#34d399',
                          boxShadow: '0 0 8px #34d399'
                        }}
                      />
                    )}
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Action Buttons: Language Toggle, WhatsApp & Book Now */}
            <div className="d-flex align-items-center gap-2 flex-shrink-0">
              <div className="d-none d-sm-block">
                <LanguageToggle size="sm" />
              </div>

              {!isTamil && (
                <a 
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_FARM_WHATSAPP || '919486880641'}?text=Hello%20Eathamozhi%20Farm,%20I%20am%20interested%20in%20coconut%20seedlings%20and%20saplings`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm fw-semibold d-none d-xxl-inline-flex align-items-center gap-1 px-3 py-2 rounded-pill text-decoration-none transition-all text-nowrap"
                  style={{
                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(5, 150, 105, 0.32))',
                    border: '1px solid rgba(74, 222, 128, 0.38)',
                    color: '#86efac'
                  }}
                  title="Direct WhatsApp Help"
                >
                  <i className="bi bi-whatsapp"></i>
                  <span>{t('nav.chat')}</span>
                </a>
              )}

              <Link 
                href="/batches" 
                className="btn-emerald text-decoration-none text-white small fw-bold px-3 py-2 rounded-pill shadow-sm d-inline-flex align-items-center gap-2 text-nowrap"
              >
                <i className="bi bi-bag-check-fill"></i>
                <span className="d-none d-sm-inline">{t('nav.bookSaplings')}</span>
                <span className="d-sm-none">{t('nav.book')}</span>
              </Link>

              {/* Mobile Language Toggle */}
              <div className="d-sm-none">
                <LanguageToggle size="sm" showIcon={false} />
              </div>

              {/* Mobile & Tablet Menu Toggler */}
              <button 
                className={`btn ${isTamil ? 'd-xxl-none' : 'd-xl-none'} p-2 rounded-3 text-light d-inline-flex align-items-center justify-content-center`}
                style={{
                  width: '38px',
                  height: '38px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.18)'
                }}
                type="button" 
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label="Toggle Navigation Menu"
              >
                <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'} fs-5`}></i>
              </button>
            </div>

          </div>

          {/* Mobile & Tablet Dropdown Drawer */}
          {isOpen && (
            <div
              className={`${isTamil ? 'd-xxl-none' : 'd-xl-none'} mt-3 pt-3 pb-2 animate-fade-in`}
              style={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}
            >
              {/* Language Switch Banner in Mobile Menu */}
              <div
                className="d-flex align-items-center justify-content-between p-2 px-3 mb-3 rounded-3"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)'
                }}
              >
                <span className="small text-light fw-semibold d-flex align-items-center gap-2">
                  <i className="bi bi-translate text-warning fs-6"></i>
                  <span>{isTamil ? 'மொழி தேர்வு / Language' : 'Language / மொழி'}</span>
                </span>
                <LanguageToggle size="sm" />
              </div>

              <div className="d-flex flex-column gap-1">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="px-3 py-2 rounded-3 text-decoration-none fw-semibold d-flex justify-content-between align-items-center"
                      style={
                        active
                          ? {
                              color: '#ffffff',
                              background: 'rgba(16, 185, 129, 0.25)',
                              border: '1px solid rgba(52, 211, 153, 0.45)'
                            }
                          : {
                              color: 'rgba(241, 245, 249, 0.85)',
                              border: '1px solid transparent'
                            }
                      }
                    >
                      <span>{link.name}</span>
                      {link.live && (
                        <span className="badge bg-success rounded-pill extra-small">
                          {t('nav.liveStock')}
                        </span>
                      )}
                    </Link>
                  );
                })}

                <div className="pt-3 mt-2" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
                  <a 
                    href={`https://wa.me/${process.env.NEXT_PUBLIC_FARM_WHATSAPP || '919486880641'}`}
                    target="_blank" 
                    rel="noreferrer"
                    className="btn btn-sm btn-success w-100 py-2 fw-semibold mb-2 rounded-pill"
                  >
                    <i className="bi bi-whatsapp me-1"></i> WhatsApp Helpline
                  </a>
                  
                  <div className="d-flex justify-content-center gap-2 pt-1">
                    <a 
                      href={process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/share/1Fg7jUCXNM/"}
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn btn-sm btn-outline-light rounded-pill px-3 py-1 extra-small"
                      title="Facebook"
                    >
                      <i className="bi bi-facebook text-primary me-1"></i> Facebook
                    </a>
                    <a 
                      href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/eathamozhi_coconut_farm?xtok=MTFhaHJwdXk5Nzhleg=="}
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn btn-sm btn-outline-light rounded-pill px-3 py-1 extra-small"
                      title="Instagram"
                    >
                      <i className="bi bi-instagram text-danger me-1"></i> Instagram
                    </a>
                    <a 
                      href={process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@eathamozhicoconutfarm?si=DerFz4Uxlf_eW8LD"}
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn btn-sm btn-outline-light rounded-pill px-3 py-1 extra-small"
                      title="YouTube"
                    >
                      <i className="bi bi-youtube text-danger me-1"></i> YouTube
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </header>

      {/* Modern Fixed Bottom Mobile App Bar */}
      <nav
        className="fixed-bottom d-md-none glass-nav py-2 z-3 no-print"
        style={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}
      >
        <div className="container-fluid d-flex justify-content-around text-center px-1">
          <Link 
            href="/" 
            className={`text-decoration-none mobile-nav-link d-flex flex-column align-items-center ${pathname === '/' ? 'active' : 'text-light opacity-75'}`}
          >
            <i className="bi bi-house-door-fill fs-5"></i>
            <span className="extra-small mt-1" style={{ fontSize: '0.68rem' }}>{t('nav.home')}</span>
          </Link>

          <Link 
            href="/batches" 
            className={`text-decoration-none mobile-nav-link d-flex flex-column align-items-center ${pathname.startsWith('/batches') ? 'active' : 'text-light opacity-75'}`}
          >
            <i className="bi bi-grid-fill fs-5"></i>
            <span className="extra-small mt-1" style={{ fontSize: '0.68rem' }}>{isTamil ? 'நாற்றுகள்' : 'Batches'}</span>
          </Link>

          <Link 
            href="/farm" 
            className={`text-decoration-none mobile-nav-link d-flex flex-column align-items-center ${pathname.startsWith('/farm') ? 'active' : 'text-light opacity-75'}`}
          >
            <CoconutPalmIcon size={20} />
            <span className="extra-small mt-1" style={{ fontSize: '0.68rem' }}>{isTamil ? 'தாய் மரம்' : 'Trees'}</span>
          </Link>

          <Link 
            href="/tracking" 
            className={`text-decoration-none mobile-nav-link d-flex flex-column align-items-center ${pathname.startsWith('/tracking') ? 'active' : 'text-light opacity-75'}`}
          >
            <i className="bi bi-truck fs-5"></i>
            <span className="extra-small mt-1" style={{ fontSize: '0.68rem' }}>{isTamil ? 'ஆர்டர்' : 'Track'}</span>
          </Link>

          <a 
            href={`https://wa.me/${process.env.NEXT_PUBLIC_FARM_WHATSAPP || '919486880641'}`} 
            target="_blank" 
            rel="noreferrer"
            className="text-decoration-none mobile-nav-link d-flex flex-column align-items-center"
            style={{ color: '#4ade80' }}
          >
            <i className="bi bi-whatsapp fs-5"></i>
            <span className="extra-small mt-1" style={{ fontSize: '0.68rem' }}>{t('nav.chat')}</span>
          </a>
        </div>
      </nav>
    </>
  );
}
