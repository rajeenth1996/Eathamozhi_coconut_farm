'use client';

import { useLanguage } from '@/context/LanguageContext';

interface LanguageToggleProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export default function LanguageToggle({
  className = '',
  size = 'sm',
  showIcon = true,
}: LanguageToggleProps) {
  const { language, setLanguage, toggleLanguage, isTamil } = useLanguage();

  const isSmall = size === 'sm';

  return (
    <div 
      className={`d-inline-flex align-items-center rounded-pill p-1 shadow-sm transition-all ${className}`}
      role="group"
      aria-label="Language selection toggle"
      style={{
        background: 'rgba(255, 255, 255, 0.08)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        backdropFilter: 'blur(10px)'
      }}
    >
      {showIcon && (
        <span 
          className="ps-2 pe-1 text-warning d-flex align-items-center cursor-pointer"
          onClick={toggleLanguage}
          title={isTamil ? "Switch to English" : "தமிழுக்கு மாற்றவும்"}
          style={{ fontSize: isSmall ? '0.82rem' : '0.95rem' }}
        >
          <i className="bi bi-translate"></i>
        </span>
      )}

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`btn rounded-pill fw-bold transition-all border-0 ${
          isSmall ? 'py-1 px-2 extra-small' : 'py-1 px-3 small'
        }`}
        style={{
          minWidth: isSmall ? '34px' : '44px',
          letterSpacing: '0.02em',
          color: language === 'en' ? '#ffffff' : 'rgba(241, 245, 249, 0.72)',
          background: language === 'en' ? 'linear-gradient(135deg, #0a6e4e, #10b981)' : 'transparent',
          transition: 'all 0.2s ease-in-out'
        }}
        aria-pressed={language === 'en'}
        title="View website in English"
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage('ta')}
        className={`btn rounded-pill fw-bold transition-all border-0 ${
          isSmall ? 'py-1 px-2 extra-small' : 'py-1 px-3 small'
        }`}
        style={{
          minWidth: isSmall ? '46px' : '58px',
          letterSpacing: '0.01em',
          color: language === 'ta' ? '#ffffff' : 'rgba(241, 245, 249, 0.72)',
          background: language === 'ta' ? 'linear-gradient(135deg, #0a6e4e, #10b981)' : 'transparent',
          transition: 'all 0.2s ease-in-out'
        }}
        aria-pressed={language === 'ta'}
        title="தமிழுக்கு மாற்றவும் (Switch to Tamil)"
      >
        தமிழ்
      </button>
    </div>
  );
}
