import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaBars, FaBell, FaCalendarAlt, FaEllipsisH, FaHeart, FaHome, FaLayerGroup, FaNewspaper, FaTimes } from 'react-icons/fa';

const menuItems = [
  { label: 'Home', to: '/', icon: FaHome },
  { label: 'Programs', to: '/programs', icon: FaLayerGroup },
  { label: 'Events', to: '/events', icon: FaCalendarAlt },
  { label: 'Updates', to: '/updates', icon: FaNewspaper },
  { label: 'Impact', to: '/impact', icon: FaHeart },
  { label: 'More', to: '/more', icon: FaEllipsisH },
];

const hiddenPathPrefixes = ['/admin', '/bdm', '/exam-dashboard', '/hallticket', '/payment', '/student'];

const MobileAppHeader = ({ welcomeScreen = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isProgramDetail = pathname.startsWith('/teacher-academy') || pathname.startsWith('/science-project-program');

  if (hiddenPathPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return null;
  }

  return (
    <>
      <header className={`mobile-app-header${welcomeScreen ? ' mobile-app-header--welcome' : ''}`}>
        {!welcomeScreen && (isProgramDetail ? (
          <Link
            className="mobile-app-header__icon"
            to="/programs"
            aria-label="Back to Programs"
            onClick={() => setMenuOpen(false)}
          >
            <FaArrowLeft aria-hidden="true" />
          </Link>
        ) : (
          <button
            className="mobile-app-header__icon"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        ))}

        <Link
          className="mobile-app-header__brand"
          to="/"
          aria-label="Give Laurels Foundation of India home"
          onClick={() => setMenuOpen(false)}
        >
          <img className="mobile-app-header__logo" src="/LOGO.png" alt="" />
          <span className="mobile-app-header__wordmark">
            <span className="mobile-app-header__tagline">Honoring Excellence, Inspiring Future</span>
            <img src="/LOGO_NAME.png" alt="Give Laurels Foundation of India" />
          </span>
        </Link>

        {!welcomeScreen && (
          <Link
            className="mobile-app-header__icon mobile-app-header__notifications"
            to="/more"
            aria-label="Open More"
            onClick={() => setMenuOpen(false)}
          >
            <FaBell aria-hidden="true" />
            <span className="mobile-app-header__notification-dot" aria-hidden="true" />
          </Link>
        )}
      </header>

      {!welcomeScreen && menuOpen && (
        <>
          <button
            className="mobile-app-menu-backdrop"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav className="mobile-app-menu" aria-label="App menu">
            <div className="mobile-app-menu__heading">
              <span>Explore Give Laurels</span>
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <FaTimes aria-hidden="true" />
              </button>
            </div>
            {menuItems.map(({ label, to, icon: Icon }) => {
              const isActive = pathname === to || (
                to === '/programs'
                && (pathname.startsWith('/teacher-academy') || pathname.startsWith('/science-project-program'))
              );
              return (
                <Link
                  className={`mobile-app-menu__link${isActive ? ' active' : ''}`}
                  to={to}
                  key={to}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </>
      )}
    </>
  );
};

export default MobileAppHeader;
