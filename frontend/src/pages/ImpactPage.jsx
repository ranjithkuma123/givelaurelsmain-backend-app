import React from 'react';
import Seo from '../components/Seo';
import '../App.css';
import '../styles/impactPage.css';

const missionVisionCards = [
  {
    id: 'mission',
    eyebrow: 'Purpose & Action',
    title: 'Our Mission',
    icon: 'fa-bullseye',
    artwork: '/mv_books.png',
    points: [
      { icon: '/mv_05.png', text: 'To identify and develop student potential beyond regular classroom learning.' },
      { icon: '/mv_06.png', text: 'To strengthen logical reasoning, analytical thinking, and decision-making skills.' },
      { icon: '/mv_07.png', text: 'To encourage healthy academic competition and self-improvement.' },
      { icon: '/mv_08.png', text: 'To provide students with exposure to aptitude-based assessments from an early age.' },
      { icon: '/mv_09.png', text: 'To help students build a strong foundation for future competitive examinations and career success.' },
    ],
  },
  {
    id: 'vision',
    eyebrow: 'Future & Impact',
    title: 'Our Vision',
    icon: 'fa-eye',
    artwork: '/mv_mountain.png',
    points: [
      { icon: '/mv_10.png', text: 'To provide a future where every individual has access to quality education and equal opportunities.' },
      { icon: '/mv_11.png', text: 'To nurture excellence in academics, sports, innovation, arts, and leadership through recognition and encouragement.' },
      { icon: '/mv_12.png', text: 'To empower students with scholarships, skill development, and career opportunities for lifelong success.' },
      { icon: '/mv_13.png', text: 'To inspire educational excellence by promoting institutions, research, training, and digital learning initiatives.' },
      { icon: '/mv_14.png', text: 'To create an inclusive society by supporting women, underprivileged, and orphaned children.' },
    ],
  },
];

const focusAreas = [
  {
    title: 'Scholarships &\nFinancial Assistance',
    description: 'Our initiatives aim to provide scholarships, fee assistance, and educational support for meritorious students.',
    tone: 'scholarships',
    icon: 'fa-graduation-cap',
    artwork: '/FOCUS_SCHOLARSHIPS.png',
    tags: [
      { icon: 'fa-medal', text: 'Merit Scholarships' },
      { icon: 'fa-hand-holding-usd', text: 'Financial Aid' },
    ],
  },
  {
    title: 'Awards and\nRecognition',
    description: 'We aim to recognize outstanding achievements in academics, sports, innovation, leadership, and arts.',
    tone: 'awards',
    icon: 'fa-trophy',
    artwork: '/FOCUS_AWARDS.png',
    tags: [
      { icon: 'fa-star', text: 'Laurels Awards' },
      { icon: 'fa-award', text: 'Sports Honors' },
    ],
  },
  {
    title: 'Career &\nSkill Development',
    description: 'Our programs aim to build professional skills, communication, soft skills, and career readiness for students.',
    tone: 'career',
    icon: 'fa-laptop',
    artwork: '/FOCUS_CAREER.png',
    tags: [
      { icon: 'fa-briefcase', text: 'Skill Programs' },
      { icon: 'fa-cogs', text: 'Soft Skills' },
    ],
  },
  {
    title: 'Women\nEmpowerment',
    description: 'Our initiatives aim to empower women through leadership programs, skill training, and self-reliance opportunities.',
    tone: 'women',
    icon: 'fa-venus',
    artwork: '/FOCUS_WOMEN.png',
    tags: [
      { icon: 'fa-users', text: 'Leadership' },
      { icon: 'fa-seedling', text: 'Self-Reliance' },
    ],
  },
  {
    title: 'Community\nWelfare',
    description: 'Our welfare mission aims to support health awareness, nutrition drives, fitness initiatives, and social care.',
    tone: 'community',
    icon: 'fa-heart',
    artwork: '/FOCUS_COMMUNITY.png',
    tags: [
      { icon: 'fa-heartbeat', text: 'Health Drives' },
      { icon: 'fa-leaf', text: 'Grassroots' },
    ],
  },
  {
    title: 'CSR &\nSocial Impact',
    description: 'We aim to collaborate with partner organizations to implement impactful CSR initiatives and awareness campaigns.',
    tone: 'csr',
    icon: 'fa-handshake',
    artwork: '/FOCUS_CSR.png',
    tags: [
      { icon: 'fa-building', text: 'CSR Partners' },
      { icon: 'fa-bullhorn', text: 'Campaigns' },
    ],
  },
];

const ImpactPage = () => (
  <main className="mobile-hub-page mobile-impact-page impact-page">
    <Seo
      title="Our Impact — Give Laurels Foundation of India"
      description="Explore Give Laurels Foundation’s mission, vision, and six focus areas supporting students, women, educators, and communities."
      path="/impact"
    />

    <section className="impact-page-section" aria-labelledby="impact-mission-title">
      <header className="impact-section-heading">
        <div className="impact-section-title-row">
          <span aria-hidden="true">❧</span>
          <h1 id="impact-mission-title">Mission <em>&amp; Vision</em></h1>
          <span aria-hidden="true">❧</span>
        </div>
        <p>Driving educational excellence across India</p>
        <span className="impact-section-divider" aria-hidden="true" />
      </header>

      <div className="impact-mission-grid">
        {missionVisionCards.map((card) => (
          <article className={`impact-mission-card impact-mission-card--${card.id}`} key={card.id}>
            <header className="impact-mission-card__header">
              <span className="impact-mission-card__icon" aria-hidden="true">
                <i className={`fas ${card.icon}`} />
              </span>
              <div className="impact-mission-card__title">
                <span>{card.eyebrow}</span>
                <h2>{card.title}</h2>
              </div>
              <img src={card.artwork} alt="" />
            </header>
            <ul className="impact-mission-card__points">
              {card.points.map((point) => (
                <li key={point.icon}>
                  <img src={point.icon} alt="" />
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>

    <section className="impact-page-section impact-focus-section" aria-labelledby="impact-focus-title">
      <header className="impact-section-heading">
        <span className="impact-focus-eyebrow">Our Core Values</span>
        <div className="impact-section-title-row">
          <span aria-hidden="true">❧</span>
          <h2 id="impact-focus-title">Our Core <em>Focus Areas</em></h2>
          <span aria-hidden="true">❧</span>
        </div>
        <p>Driving impact through six key pillars of action</p>
        <span className="impact-section-divider" aria-hidden="true" />
      </header>

      <div className="impact-focus-grid">
        {focusAreas.map((area) => (
          <article className={`impact-focus-card impact-focus-card--${area.tone}`} key={area.tone}>
            <div className="impact-focus-card__content">
              <header className="impact-focus-card__header">
                <span aria-hidden="true"><i className={`fas ${area.icon}`} /></span>
                <h3>{area.title}</h3>
              </header>
              <div className="impact-focus-card__body">
                <p>{area.description}</p>
                <img src={area.artwork} alt="" />
              </div>
            </div>
            <footer className="impact-focus-card__tags">
              {area.tags.map((tag) => (
                <span key={tag.text}>
                  <i className={`fas ${tag.icon}`} aria-hidden="true" />
                  {tag.text}
                </span>
              ))}
            </footer>
          </article>
        ))}
      </div>
    </section>
  </main>
);

export default ImpactPage;
