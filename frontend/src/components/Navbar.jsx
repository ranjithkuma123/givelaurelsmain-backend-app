// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('');
  const navbarRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Track active route & scroll-spy section on homepage
  useEffect(() => {
    if (location.pathname === '/contact-us') {
      setActiveNav('contact');
      return undefined;
    }
    if (location.pathname === '/programs') {
      setActiveNav('programs');
      return undefined;
    }
    if (location.pathname === '/impact') {
      setActiveNav('impact');
      return undefined;
    }
    if (location.pathname !== '/') {
      setActiveNav('');
      return undefined;
    }

    const sections = ['about', 'our-examination', 'csr-sponsorship', 'contact'];
    const handleActiveScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveNav(current);
    };

    handleActiveScroll();
    window.addEventListener('scroll', handleActiveScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleActiveScroll);
  }, [location.pathname]);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
        if (navbarRef.current) {
          navbarRef.current.classList.add('scrolled');
        }
      } else {
        setIsScrolled(false);
        if (navbarRef.current) {
          navbarRef.current.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Apply Now click - close mobile menu
  const handleApplyNow = () => {
    setIsMenuActive(false);
  };

  // Handle smooth scroll for anchor links
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsMenuActive(false);
    setActiveNav(sectionId);
    
    const section = document.getElementById(sectionId);
    if (section) {
      const navbarHeight = 80;
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      // If section not found, navigate to home with hash
      navigate(`/#${sectionId}`);
    }
  };

  // Handle logo click - navigate to home
  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsMenuActive(false);
    if (window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar" ref={navbarRef}>
      <style>{`
        #navbar {
          background: #ffffff !important;
          border-bottom: 1.5px solid rgba(250, 204, 21, 0.58) !important;
          box-shadow: 0 8px 26px rgba(8, 43, 89, 0.09) !important;
          height: 62px !important;
          min-height: 62px !important;
          padding: 0 !important;
        }
        #navbar .nav-container {
          height: 100% !important;
          min-height: 0 !important;
          padding: 0 18px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
        }
        #navbar .nav-cta-btn {
          padding: 8px 18px !important;
          font-size: 0.88rem !important;
          line-height: 1.15 !important;
          border-radius: 999px !important;
        }
        @media (min-width: 992px) {
          #navbar {
            top: 10px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: calc(100% - 40px) !important;
            max-width: 1198px !important;
            height: 62px !important;
            min-height: 62px !important;
            border-radius: 16px !important;
            border: 1.5px solid rgba(250, 204, 21, 0.62) !important;
            box-shadow: 0 10px 28px rgba(8, 43, 89, 0.1) !important;
          }
          #navbar .nav-container {
            gap: 18px !important;
            padding: 0 22px !important;
            align-items: center !important;
          }
          #navbar .nav-logo {
            flex-shrink: 0 !important;
            display: flex !important;
            align-items: center !important;
          }
          #navbar .nav-menu {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: clamp(14px, 1.8vw, 24px) !important;
            flex-wrap: nowrap !important;
          }
          #navbar .nav-menu li {
            flex-shrink: 0 !important;
          }
          #navbar .nav-menu li a {
            white-space: nowrap !important;
            font-size: 0.9rem !important;
            line-height: 1 !important;
            display: inline-flex !important;
            align-items: center !important;
            padding: 7px 13px !important;
            border-radius: 999px !important;
            transition: background 0.2s ease, color 0.2s ease !important;
          }
          #navbar .nav-menu li a.nav-link-active {
            background: #e8f1ff !important;
            color: #1b5da8 !important;
            font-weight: 700 !important;
          }
          #navbar .nav-right,
          #navbar .nav-cta-btn {
            flex-shrink: 0 !important;
            white-space: nowrap !important;
          }
        }
        @media (max-width: 991px) {
          #navbar {
            top: 6px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: calc(100% - 12px) !important;
            max-width: none !important;
            height: clamp(68px, 12vw, 92px) !important;
            min-height: clamp(68px, 12vw, 92px) !important;
            border: 1.5px solid rgba(249, 112, 192, 0.38) !important;
            border-radius: 30px !important;
            box-shadow: 0 8px 28px rgba(89, 29, 100, 0.14) !important;
          }
          #navbar .nav-container {
            padding: 0 clamp(12px, 4vw, 32px) !important;
          }
          #navbar .nav-logo img:first-child {
            height: clamp(38px, 7.8vw, 60px) !important;
          }
          #navbar .nav-logo img:last-child {
            height: clamp(24px, 5vw, 39px) !important;
          }
          #navbar .hamburger {
            display: flex !important;
            width: 42px !important;
            height: 42px !important;
          }
          #navbar .nav-right .nav-cta-btn {
            display: none !important;
          }
          #navbar .mobile-register-item {
            display: block !important;
            width: 100%;
            margin-top: 10px;
          }
          #navbar .nav-menu {
            position: fixed;
            top: calc(6px + clamp(68px, 12vw, 92px));
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 1.25rem 1.5rem;
            gap: 0.45rem;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
            transform: translateY(-120%);
            transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 0;
            pointer-events: none;
            margin: 0;
            z-index: 999;
            border-bottom: 1px solid rgba(0, 0, 0, 0.06);
            max-height: calc(100vh - 6px - clamp(68px, 12vw, 92px));
            overflow-y: auto;
          }
          #navbar .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }
          #navbar .nav-menu li {
            width: 100%;
          }
          #navbar .nav-menu li a {
            width: 100%;
            text-align: center;
            display: block;
            padding: 0.75rem;
            border-radius: 12px;
            font-size: 0.98rem;
          }
        }
        @media (max-width: 440px) {
          #navbar .nav-container {
            padding: 0 12px !important;
          }
          #navbar .nav-logo img:first-child {
            height: 38px !important;
          }
          #navbar .nav-logo img:last-child {
            height: 24px !important;
            margin-left: 5px !important;
          }
        }
        body.glf-native-app #navbar {
          top: env(safe-area-inset-top, 0px) !important;
        }
        body.glf-native-app #navbar .nav-menu {
          top: calc(6px + clamp(68px, 12vw, 92px) + env(safe-area-inset-top, 0px)) !important;
          max-height: calc(100vh - 6px - clamp(68px, 12vw, 92px) - env(safe-area-inset-top, 0px));
        }
      `}</style>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={handleLogoClick}>
          <img loading="lazy" src="/LOGO.png" alt="Give Laurels Foundation emblem" style={{ height: '42px', width: 'auto', objectFit: 'contain' }} />
          <img loading="lazy" src="/LOGO_NAME.png" alt="Give Laurels Foundation" style={{ height: '28px', width: 'auto', objectFit: 'contain', marginLeft: '6px' }} />
        </Link>
        <ul className={`nav-menu ${isMenuActive ? 'active' : ''}`} id="navMenu">
          <li>
            {/* Scrolls to the About section (id="about") on the home page.
                From any other page, navigate home first then scroll once
                the section is mounted. */}
            <a
              href="/#about"
              className={activeNav === 'about' ? 'nav-link-active' : ''}
              onClick={(e) => handleNavClick(e, 'about')}
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="/programs"
              className={activeNav === 'programs' ? 'nav-link-active' : ''}
              onClick={(e) => {
                e.preventDefault();
                setIsMenuActive(false);
                navigate('/programs');
              }}
            >
              Our Programs
            </a>
          </li>
          <li>
            <a
              href="/more#more-csr"
              onClick={(e) => {
                e.preventDefault();
                setIsMenuActive(false);
                navigate('/more#more-csr');
              }}
            >
              CSR Sponsorship
            </a>
          </li>
          <li>
            <Link
              to="/impact"
              className={activeNav === 'impact' ? 'nav-link-active' : ''}
              onClick={() => {
                setIsMenuActive(false);
                setActiveNav('impact');
              }}
            >
              Our Impact
            </Link>
          </li>
          <li>
            {/* Same fix as About Us above - real link to the dedicated
                Contact Us page instead of a same-page-only anchor. */}
            <Link
              to="/contact-us"
              className={activeNav === 'contact' ? 'nav-link-active' : ''}
              onClick={() => {
                setIsMenuActive(false);
                setActiveNav('contact');
              }}
            >
              Contact Us
            </Link>
          </li>
          <li className="mobile-register-item">
            <Link 
              to="/register" 
              className="btn-glowing-pulse"
              onClick={handleApplyNow}
              style={{
                width: '100%',
                margin: '10px 0 0 0',
                justifyContent: 'center',
                boxSizing: 'border-box'
              }}
            >
              <span>Register Now</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </li>
        </ul>
        <div className="nav-right">
          <Link 
            to="/register" 
            className="nav-cta-btn btn-glowing-pulse"
            onClick={handleApplyNow}
          >
            <span>Register Now</span>
            <i className="fas fa-arrow-right"></i>
          </Link>
          <button 
            className={`hamburger ${isMenuActive ? 'active' : ''}`} 
            id="hamburger" 
            aria-label="Toggle menu" 
            onClick={toggleMenu}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;