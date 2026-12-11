import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import './UpdatesPage.css';

const updates = [
  {
    label: 'Teacher Academy',
    title: 'Teaching Aspirant Programs',
    description: 'Explore TET and DSC preparation, learning resources and mentorship.',
    to: '/teacher-academy',
    icon: 'fa-chalkboard-teacher',
    tone: 'purple',
    action: 'Explore Program',
  },
  {
    label: 'Science Project Program',
    title: 'Explore. Experiment. Innovate.',
    description: 'Discover hands-on project activities, science models and robotics.',
    to: '/science-project-program',
    icon: 'fa-flask',
    tone: 'blue',
    action: 'View Program',
  },
  {
    label: 'Rangavallika',
    title: 'Grand Rangoli Festival',
    description: 'See event details for the Rangavallika 2026–2027 celebration.',
    to: 'https://rangoli.givelaurelsfoundation.com/#home',
    icon: 'fa-palette',
    tone: 'orange',
    action: 'View Event',
    external: true,
  },
  {
    label: 'GTST+',
    title: 'Global Talent Scholarship Test Plus',
    description: 'Visit the GTST+ page for scholarship test information.',
    to: '/gtst',
    icon: 'fa-graduation-cap',
    tone: 'green',
    action: 'Learn More',
  },
];

const UpdatesPage = () => (
  <main className="updates-page">
    <Seo
      title="Updates — Give Laurels Foundation of India"
      description="Browse program news, event notices and updates from Give Laurels Foundation of India."
      path="/updates"
    />
    <div className="updates-page__content">
      <header className="updates-hero">
        <span><i className="fas fa-bell" aria-hidden="true" /> News &amp; Announcements</span>
        <h1>Updates</h1>
        <p>Program information and event notices from Give Laurels Foundation.</p>
      </header>

      <section className="updates-list" aria-label="Program and event updates">
        {updates.map((update) => {
          const CardContent = (
            <>
              <span className={`updates-card__icon updates-card__icon--${update.tone}`}>
                <i className={`fas ${update.icon}`} aria-hidden="true" />
              </span>
              <span className="updates-card__copy">
                <span className="updates-card__label">{update.label}</span>
                <strong>{update.title}</strong>
                <span className="updates-card__description">{update.description}</span>
                <span className="updates-card__action">
                  {update.action} <i className="fas fa-arrow-right" aria-hidden="true" />
                </span>
              </span>
            </>
          );

          return update.external ? (
            <a className="updates-card" href={update.to} key={update.label}>
              {CardContent}
            </a>
          ) : (
            <Link className="updates-card" to={update.to} key={update.label}>
              {CardContent}
            </Link>
          );
        })}
      </section>
    </div>
  </main>
);

export default UpdatesPage;
