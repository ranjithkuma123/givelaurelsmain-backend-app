import React from 'react';
import Seo from '../components/Seo';
import Home from './Home';
import '../App.css';

const ProgramsPage = () => (
  <main className="programs-page">
    <Seo
      title="Our Programs — Give Laurels Foundation of India"
      description="Explore scholarship exams, free beautician training, cultural competitions, and teacher development programs from Give Laurels Foundation of India."
      path="/programs"
    />
    <header className="programs-page-header">
      <span className="programs-page-eyebrow">
        <i className="fas fa-graduation-cap" aria-hidden="true" />
        Our Programs &amp; Initiatives
      </span>
      <div className="programs-page-title-row">
        <span className="programs-page-laurel" aria-hidden="true">
          <i className="fas fa-leaf" />
          <i className="fas fa-leaf" />
          <i className="fas fa-leaf" />
        </span>
        <h1>Our <span>Programs</span></h1>
        <span className="programs-page-laurel programs-page-laurel-right" aria-hidden="true">
          <i className="fas fa-leaf" />
          <i className="fas fa-leaf" />
          <i className="fas fa-leaf" />
        </span>
      </div>
    </header>
    <div className="programs-tab-home-cards">
      <Home programsOnly />
    </div>
  </main>
);

export default ProgramsPage;
