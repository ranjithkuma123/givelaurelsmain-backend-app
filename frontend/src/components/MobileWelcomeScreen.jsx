import React, { useCallback, useRef, useState } from 'react';
import FoundationLogoOrbit from './FoundationLogoOrbit';

const MobileWelcomeScreen = ({ onContinue }) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const hasStartedLeaving = useRef(false);

  const beginExit = useCallback(() => {
    if (hasStartedLeaving.current) return;
    hasStartedLeaving.current = true;
    setIsLeaving(true);
    window.setTimeout(onContinue, 420);
  }, [onContinue]);

  return (
    <main className={`mobile-welcome-screen${isLeaving ? ' is-leaving' : ''}`}>
      <div className="mobile-welcome-content">
        <FoundationLogoOrbit className="mobile-welcome-orbit" />
        <div className="mobile-welcome-pill">
          <span>Non-Profit Organization</span>
          <span>Section 8 Company</span>
        </div>
        <p className="mobile-welcome-mission">
          Empowering Education <span aria-hidden="true">•</span> Skill Development <span aria-hidden="true">•</span> Community Welfare
        </p>
        <button className="mobile-welcome-button" type="button" onClick={beginExit}>
          Get Started <span aria-hidden="true">→</span>
        </button>
      </div>
    </main>
  );
};

export default MobileWelcomeScreen;
