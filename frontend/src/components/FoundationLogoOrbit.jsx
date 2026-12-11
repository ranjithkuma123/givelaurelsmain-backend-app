import React from 'react';

const photos = [
  {
    src: '/images/foundation-orbit/classroom-learning.jpg',
    sector: 'polygon(50% 50%, 22% 0, 78% 0)',
    frame: { left: '15%', top: '0%', width: '70%', height: '50%' },
  },
  {
    src: '/images/foundation-orbit/science-lab.jpg',
    sector: 'polygon(50% 50%, 22% 0, 0 0, 0 68%)',
    frame: { left: '0%', top: '0%', width: '85%', height: '68%' },
  },
  {
    src: '/images/foundation-orbit/student-awards.jpg',
    sector: 'polygon(50% 50%, 78% 0, 100% 0, 100% 66%)',
    frame: { left: '18%', top: '0%', width: '82%', height: '66%' },
  },
  {
    src: '/images/foundation-orbit/rangoli-activity.jpg',
    sector: 'polygon(50% 50%, 50% 100%, 0 100%, 0 68%)',
    frame: { left: '0%', top: '50%', width: '57%', height: '50%' },
  },
  {
    src: '/HERO_BEAUTICIAN.jpg',
    sector: 'polygon(50% 50%, 100% 66%, 100% 100%, 50% 100%)',
    frame: { left: '11%', top: '50%', width: '89%', height: '50%' },
  },
];

const FoundationLogoOrbit = ({ className = '' }) => (
  <div className={`foundation-logo-orbit ${className}`.trim()}>
    <div className="foundation-logo-orbit__track" aria-hidden="true">
      {photos.map((photo, index) => (
        <div
          key={photo.src}
          className="foundation-logo-orbit__item"
          style={{
            '--orbit-sector': photo.sector,
            '--orbit-delay': `${index * 220}ms`,
            '--photo-left': photo.frame.left,
            '--photo-top': photo.frame.top,
            '--photo-width': photo.frame.width,
            '--photo-height': photo.frame.height,
          }}
        >
          <img className="foundation-logo-orbit__photo" src={photo.src} alt="" />
        </div>
      ))}
      <svg
        className="foundation-logo-orbit__dividers"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 50 22 0M50 50 78 0M50 50 100 66M50 50 50 100M50 50 0 68" />
      </svg>
    </div>
    <div
      className="foundation-logo-orbit__center"
      role="img"
      aria-label="Give Laurels Foundation of India. Honoring Excellence, Inspiring Future."
    >
      <img
        className="foundation-logo-orbit__logo"
          src="/FOUNDATION_ORBIT_LOGO_CIRCLE.png"
        alt=""
      />
        <span className="foundation-logo-orbit__tagline">
          Honoring Excellence,
          <br />
          Inspiring Future
        </span>
      <strong className="foundation-logo-orbit__name">
        Give Laurels
        <br />
        Foundation of India
      </strong>
        <span className="foundation-logo-orbit__underline" aria-hidden="true" />
    </div>
  </div>
);

export default FoundationLogoOrbit;
