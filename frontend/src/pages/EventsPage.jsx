import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import './EventsPage.css';

const categories = ['All Events', 'Competitions', 'Workshops', 'Seminars', 'Festivals'];

const upcomingEvents = [
  {
    category: 'Festivals',
    title: 'RANGAVALLIKA 2026–2027',
    subtitle: 'Grand Rangoli Festival',
    date: '03 Jan 2027',
    duration: '4–6 Hours (One Day)',
    location: 'Public Ground, Hyderabad',
    participants: '1,000+ Participants',
    image: '/HERO_RANGAVALLIKA.jpg',
    registerUrl: 'https://rangoli.givelaurelsfoundation.com/register',
    flag: 'Flagship Event',
  },
  {
    category: 'Workshops',
    title: 'Teacher Academy Workshops',
    subtitle: 'TET & DSC Preparation Workshops',
    date: 'Monthly',
    duration: 'Interactive sessions',
    location: 'Teacher Academy',
    participants: 'For teaching aspirants',
    image: '/PROGRAM_TEACHERS_ACADEMY.png',
    internalUrl: '/teacher-academy',
  },
];

const pastEvents = [
  { category: 'Competitions', title: 'Scholarship Award Ceremony', icon: 'fa-trophy', image: '/HERO_IMAGE.png' },
  { category: 'Competitions', title: 'Science Project Expo', icon: 'fa-flask' },
  { category: 'Seminars', title: 'Education Seminar', icon: 'fa-chalkboard-teacher' },
  { category: 'Festivals', title: 'Cultural Fest', icon: 'fa-palette', image: '/HERO_RANGAVALLIKA.jpg' },
];

const EventsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All Events');
  const visibleUpcoming = upcomingEvents.filter((event) => (
    activeCategory === 'All Events' || event.category === activeCategory
  ));
  const visiblePast = pastEvents.filter((event) => (
    activeCategory === 'All Events' || event.category === activeCategory
  ));

  return (
    <main className="events-page">
      <Seo
        title="Events — Give Laurels Foundation of India"
        description="Explore Give Laurels Foundation programs, competitions, workshops, seminars and cultural events."
        path="/events"
      />
      <div className="events-page__content">
        <section className="events-hero" aria-labelledby="events-page-title">
          <div className="events-hero__copy">
            <span className="events-hero__eyebrow">
              <i className="fas fa-calendar-alt" aria-hidden="true" />
              Give Laurels Foundation
            </span>
            <h1 id="events-page-title">Our Events</h1>
            <p>Programs, competitions, workshops and grand events for student development.</p>
          </div>
          <div className="events-hero__art" aria-hidden="true">
            <i className="fas fa-microphone-alt events-hero__mic" />
            <i className="fas fa-users events-hero__crowd" />
            <span className="events-hero__light events-hero__light--one" />
            <span className="events-hero__light events-hero__light--two" />
            <span className="events-hero__light events-hero__light--three" />
          </div>
        </section>

        <nav className="events-categories" aria-label="Filter events by category">
          {categories.map((category, index) => (
            <button
              className={`events-category${activeCategory === category ? ' active' : ''}`}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              <i
                className={`fas ${['fa-calendar-alt', 'fa-trophy', 'fa-chalkboard-teacher', 'fa-microphone-alt', 'fa-holly-berry'][index]}`}
                aria-hidden="true"
              />
              <span>{category}</span>
            </button>
          ))}
        </nav>

        <section className="events-section" id="events-upcoming" aria-labelledby="events-upcoming-title">
          <div className="events-section__heading">
            <h2 id="events-upcoming-title">
              <i className="fas fa-calendar-day" aria-hidden="true" />
              Upcoming Events
            </h2>
            <a href="#events-past">View All <i className="fas fa-arrow-right" aria-hidden="true" /></a>
          </div>

          {visibleUpcoming.length > 0 ? (
            <div className="events-upcoming-list">
              {visibleUpcoming.map((event) => (
                <article className="event-feature-card" key={event.title}>
                  <img className="event-feature-card__image" src={event.image} alt="" />
                  <div className="event-feature-card__details">
                    <span className="event-feature-card__category">{event.category}</span>
                    <h3>{event.title}</h3>
                    <strong>{event.subtitle}</strong>
                    <div className="event-feature-card__facts">
                      <span><i className="fas fa-calendar-alt" aria-hidden="true" />{event.date}</span>
                      <span><i className="far fa-clock" aria-hidden="true" />{event.duration}</span>
                      <span><i className="fas fa-map-marker-alt" aria-hidden="true" />{event.location}</span>
                      <span><i className="fas fa-users" aria-hidden="true" />{event.participants}</span>
                    </div>
                  </div>
                  {event.flag && <span className="event-feature-card__flag">{event.flag}</span>}
                  {event.internalUrl ? (
                    <Link className="event-feature-card__action" to={event.internalUrl}>
                      Explore <i className="fas fa-arrow-right" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a className="event-feature-card__action" href={event.registerUrl}>
                      Register Now <i className="fas fa-arrow-right" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="events-empty-state">No upcoming {activeCategory.toLowerCase()} dates are listed right now. Check back for announcements.</p>
          )}
        </section>

        <section className="events-featured-programs" aria-label="Featured programs">
          <article className="events-promo-card events-promo-card--gtst">
            <div className="events-promo-card__art"><i className="fas fa-graduation-cap" aria-hidden="true" /></div>
            <div>
              <span>GTST+ 2026</span>
              <h2>Global Talent Scholarship Test Plus</h2>
              <Link to="/gtst">Know More <i className="fas fa-arrow-right" aria-hidden="true" /></Link>
            </div>
          </article>
          <article className="events-promo-card events-promo-card--teacher">
            <div className="events-promo-card__art"><i className="fas fa-chalkboard-teacher" aria-hidden="true" /></div>
            <div>
              <span>Monthly Workshops</span>
              <h2>Teacher Academy Workshops</h2>
              <Link to="/teacher-academy">Explore <i className="fas fa-arrow-right" aria-hidden="true" /></Link>
            </div>
          </article>
        </section>

        <section className="events-section" id="events-past" aria-labelledby="events-past-title">
          <div className="events-section__heading">
            <h2 id="events-past-title">
              <i className="fas fa-chart-line" aria-hidden="true" />
              Past Events
            </h2>
            <button type="button" onClick={() => setActiveCategory('All Events')}>
              View All <i className="fas fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
          <div className="events-past-grid">
            {visiblePast.map((event) => (
              <article className="event-past-card" key={event.title}>
                {event.image ? (
                  <img src={event.image} alt="" />
                ) : (
                  <span className="event-past-card__art"><i className={`fas ${event.icon}`} aria-hidden="true" /></span>
                )}
                <h3>{event.title}</h3>
              </article>
            ))}
            {visiblePast.length === 0 && (
              <p className="events-empty-state">No past events are listed for this category yet.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default EventsPage;
