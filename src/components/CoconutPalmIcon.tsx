import React from 'react';

interface CoconutPalmIconProps {
  size?: number;
  className?: string;
}

export default function CoconutPalmIcon({ size = 20, className = '' }: CoconutPalmIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Trunk */}
      <path d="M12 21c-.5-4.5.2-8.5 1.8-12" />
      {/* Ground line */}
      <path d="M8.5 21h7" />
      {/* Palm fronds */}
      <path d="M13.8 9C11 6.5 7.5 6.2 4.5 8" />
      <path d="M13.8 9C11.2 4.8 8.2 3.5 5.5 4.2" />
      <path d="M13.8 9C15.5 5 18.2 3.8 20.5 5" />
      <path d="M13.8 9C16.8 7 19.5 7.6 21 10" />
      <path d="M13.8 9c-.6-3.2.4-5.4 1.8-6.5" />
      {/* Coconuts cluster */}
      <circle cx="12.2" cy="10.4" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="14.6" cy="10.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="13.4" cy="11.8" r="1.0" fill="currentColor" stroke="none" />
    </svg>
  );
}
