import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaCalendarAlt, FaEllipsisH, FaHeart, FaHome, FaLayerGroup, FaNewspaper } from 'react-icons/fa';

const tabs = [
  { label: 'Home', to: '/', icon: FaHome, matches: (path) => path === '/' },
  { label: 'Programs', to: '/programs', icon: FaLayerGroup, matches: (path) => path.startsWith('/programs') || path.startsWith('/teacher-academy') || path.startsWith('/science-project-program') },
  { label: 'Events', to: '/events', icon: FaCalendarAlt, matches: (path) => path.startsWith('/events') },
  { label: 'Updates', to: '/updates', icon: FaNewspaper, matches: (path) => path.startsWith('/updates') },
  { label: 'Impact', to: '/impact', icon: FaHeart, matches: (path) => path === '/impact' },
  { label: 'More', to: '/more', icon: FaEllipsisH, matches: (path) => path === '/more' }
];

const hiddenPathPrefixes = [
  '/admin',
  '/bdm',
  '/exam-dashboard',
  '/hallticket',
  '/payment',
  '/student'
];

const MobileBottomNav = () => {
  const { pathname } = useLocation();
  const isHidden = hiddenPathPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  useEffect(() => {
    if (isHidden) return undefined;
    document.body.classList.add('glf-bottom-tabs-visible');
    return () => document.body.classList.remove('glf-bottom-tabs-visible');
  }, [isHidden]);

  if (isHidden) return null;

  return (
    <nav className="mobile-bottom-nav" aria-label="Main navigation">
      {tabs.map(({ label, to, icon: Icon, matches }) => {
        const isActive = matches(pathname);
        return (
          <Link
            className={`mobile-bottom-nav-item${isActive ? ' active' : ''}`}
            to={to}
            key={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileBottomNav;
