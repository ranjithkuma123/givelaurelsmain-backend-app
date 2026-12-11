import React from 'react';
import { Link } from 'react-router-dom';
import './TeacherAcademy.css';

const learningFeatures = [
  {
    icon: 'fa-play',
    title: 'Video Classes',
    description: 'Learn key teaching concepts at your pace.',
    tone: 'pink',
  },
  {
    icon: 'fa-book-open',
    title: 'Study Material',
    description: 'Review structured, exam-focused resources.',
    tone: 'purple',
  },
  {
    icon: 'fa-clipboard-check',
    title: 'Mock Tests',
    description: 'Practice with focused assessments.',
    tone: 'green',
  },
  {
    icon: 'fa-broadcast-tower',
    title: 'Live Sessions',
    description: 'Join interactive learning sessions.',
    tone: 'rose',
  },
  {
    icon: 'fa-users',
    title: 'Expert Mentorship',
    description: 'Get guidance for your teaching journey.',
    tone: 'blue',
  },
];

const careerPaths = [
  {
    icon: 'fa-book-reader',
    title: 'TET Preparation',
    description: 'Build subject confidence and a steady preparation routine.',
    tone: 'purple',
  },
  {
    icon: 'fa-chalkboard-teacher',
    title: 'DSC Readiness',
    description: 'Strengthen exam readiness with guided practice.',
    tone: 'gold',
  },
  {
    icon: 'fa-school',
    title: 'Classroom Confidence',
    description: 'Develop practical skills for a rewarding teaching career.',
    tone: 'green',
  },
];

const referenceFeatures = [
  { icon: 'fa-play', title: 'Video Classes', tone: 'purple' },
  { icon: 'fa-book-open', title: 'Study Materials', tone: 'green' },
  { icon: 'fa-clipboard-check', title: 'Mock Tests', tone: 'orange' },
  { icon: 'fa-users', title: 'Mentorship Support', tone: 'blue' },
];

const referenceReasons = [
  { icon: 'fa-bullseye', title: 'Exam Focused', tone: 'pink' },
  { icon: 'fa-users', title: 'Expert Faculty', tone: 'blue' },
  { icon: 'fa-chart-line', title: 'Practice & Assessment', tone: 'green' },
  { icon: 'fa-certificate', title: 'Certification Support', tone: 'gold' },
];

const referenceCourseFeatures = [
  { icon: 'fa-graduation-cap', title: 'Expert Mentors', tone: 'blue' },
  { icon: 'fa-laptop', title: 'Recorded & Live Classes', tone: 'purple' },
  { icon: 'fa-file-alt', title: 'Exam-Oriented Material', tone: 'green' },
  { icon: 'fa-chart-line', title: 'Progress Tracking', tone: 'gold' },
];

const TeacherAcademyReferenceSections = () => (
  <div className="teacher-academy-reference-content">
    <section className="teacher-academy-reference teacher-academy-reference--blue" aria-labelledby="teacher-academy-course-title">
      <div className="teacher-academy-reference-hero">
        <div className="teacher-academy-reference-hero__copy">
          <span className="teacher-academy-reference-hero__eyebrow">
            <i className="fas fa-graduation-cap" aria-hidden="true" />
            Teacher Academy
          </span>
          <h2 id="teacher-academy-course-title">Prepare <span>•</span> Practice <span>•</span> Qualify</h2>
          <p>Focused learning support for teaching aspirants across Telangana.</p>
        </div>
        <img src="/PROGRAM_TEACHERS_ACADEMY.png" alt="Teacher Academy learning resources" />
      </div>

      <div className="teacher-academy-reference-tiles teacher-academy-reference-tiles--four">
        {referenceFeatures.map((feature) => (
          <article className={`teacher-academy-reference-tile teacher-academy-reference-tile--${feature.tone}`} key={feature.title}>
            <i className={`fas ${feature.icon}`} aria-hidden="true" />
            <h3>{feature.title}</h3>
          </article>
        ))}
      </div>

      <div className="teacher-academy-reference-heading">
        <span className="teacher-academy-reference-heading__bar" aria-hidden="true" />
        <h2>Our Courses</h2>
        <span className="teacher-academy-reference-heading__tag">
          <i className="fas fa-map-marker-alt" aria-hidden="true" />
          Telangana Focus
        </span>
      </div>

      <div className="teacher-academy-reference-courses">
        <article className="teacher-academy-reference-course teacher-academy-reference-course--tet">
          <i className="fas fa-book-open" aria-hidden="true" />
          <div>
            <h3>TET</h3>
            <p>Telangana Teacher Eligibility Test</p>
          </div>
          <Link to="/?teachersAcademy=details">
            View Course <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>
        </article>
        <article className="teacher-academy-reference-course teacher-academy-reference-course--dsc">
          <i className="fas fa-edit" aria-hidden="true" />
          <div>
            <h3>DSC</h3>
            <p>Telangana District Selection Committee</p>
          </div>
          <Link to="/?teachersAcademy=details">
            View Course <i className="fas fa-arrow-right" aria-hidden="true" />
          </Link>
        </article>
      </div>

      <div className="teacher-academy-reference-heading">
        <span className="teacher-academy-reference-heading__bar" aria-hidden="true" />
        <h2>Why Choose Teacher Academy?</h2>
      </div>
      <div className="teacher-academy-reference-tiles teacher-academy-reference-tiles--four">
        {referenceReasons.map((reason) => (
          <article className={`teacher-academy-reference-tile teacher-academy-reference-tile--${reason.tone}`} key={reason.title}>
            <i className={`fas ${reason.icon}`} aria-hidden="true" />
            <h3>{reason.title}</h3>
          </article>
        ))}
      </div>

      <Link className="teacher-academy-reference-cta teacher-academy-reference-cta--blue" to="/?teachersAcademy=register">
        <i className="fas fa-user-plus" aria-hidden="true" />
        Enroll Now
        <i className="fas fa-arrow-right" aria-hidden="true" />
      </Link>
    </section>

    <section className="teacher-academy-reference teacher-academy-reference--purple" aria-labelledby="teacher-academy-telangana-title">
      <div className="teacher-academy-reference-hero">
        <div className="teacher-academy-reference-hero__copy">
          <span className="teacher-academy-reference-hero__eyebrow">
            <i className="fas fa-graduation-cap" aria-hidden="true" />
            Teacher Academy
          </span>
          <h2 id="teacher-academy-telangana-title">Teaching Career Success in Telangana</h2>
          <p>Build your knowledge and confidence through comprehensive teacher preparation.</p>
        </div>
        <img src="/PROGRAM_TEACHERS_ACADEMY.png" alt="Teacher Academy classroom learning" />
      </div>

      <div className="teacher-academy-reference-tiles teacher-academy-reference-tiles--five">
        {[
          { icon: 'fa-clipboard-check', title: 'TET Preparation' },
          { icon: 'fa-bullseye', title: 'DSC Preparation' },
          { icon: 'fa-video', title: 'Live Classes' },
          { icon: 'fa-book', title: 'Study Material' },
          { icon: 'fa-edit', title: 'Mock Tests' },
        ].map((feature) => (
          <article className="teacher-academy-reference-tile teacher-academy-reference-tile--purple" key={feature.title}>
            <i className={`fas ${feature.icon}`} aria-hidden="true" />
            <h3>{feature.title}</h3>
          </article>
        ))}
      </div>

      <div className="teacher-academy-telangana-banner">
        <div className="teacher-academy-telangana-banner__title">
          <i className="fas fa-landmark" aria-hidden="true" />
          <h2>Telangana Teacher Exams</h2>
        </div>
        <ul>
          <li><i className="fas fa-check-circle" aria-hidden="true" /> TET (Teacher Eligibility Test)</li>
          <li><i className="fas fa-check-circle" aria-hidden="true" /> DSC (District Selection Committee)</li>
          <li><i className="fas fa-check-circle" aria-hidden="true" /> Subject-wise training</li>
          <li><i className="fas fa-check-circle" aria-hidden="true" /> Practice tests and revision</li>
        </ul>
      </div>

      <div className="teacher-academy-reference-heading">
        <span className="teacher-academy-reference-heading__bar" aria-hidden="true" />
        <h2>Course Features</h2>
      </div>
      <div className="teacher-academy-reference-tiles teacher-academy-reference-tiles--four">
        {referenceCourseFeatures.map((feature) => (
          <article className={`teacher-academy-reference-tile teacher-academy-reference-tile--${feature.tone}`} key={feature.title}>
            <i className={`fas ${feature.icon}`} aria-hidden="true" />
            <h3>{feature.title}</h3>
          </article>
        ))}
      </div>

      <Link className="teacher-academy-reference-cta teacher-academy-reference-cta--purple" to="#teacher-academy-page-title">
        Explore Teacher Academy
        <i className="fas fa-arrow-right" aria-hidden="true" />
      </Link>
    </section>
  </div>
);

const TeacherAcademyShowcase = ({ isSubpage = false }) => {
  const Heading = isSubpage ? 'h1' : 'h2';

  return (
    <>
      <section
        className={`teacher-academy-showcase${isSubpage ? ' teacher-academy-showcase--page' : ' teacher-academy-showcase--home'}`}
        aria-labelledby={isSubpage ? 'teacher-academy-page-title' : 'teacher-academy-home-title'}
      >
      <div className="teacher-academy-showcase__content">
        <div className="teacher-academy-hero">
          <div className="teacher-academy-hero__copy">
            <span className="teacher-academy-eyebrow">
              <i className="fas fa-graduation-cap" aria-hidden="true" />
              Teacher Academy
            </span>
            <Heading
              id={isSubpage ? 'teacher-academy-page-title' : 'teacher-academy-home-title'}
              className="teacher-academy-hero__title"
            >
              Empowering Teaching Aspirants
            </Heading>
            <p className="teacher-academy-hero__description">
              Prepare for TET, DSC and school careers with focused learning, practice and mentorship.
            </p>
            <div className="teacher-academy-hero__actions">
              <Link className="teacher-academy-button teacher-academy-button--primary" to="/?teachersAcademy=register">
                Register Interest <i className="fas fa-arrow-right" aria-hidden="true" />
              </Link>
              {isSubpage ? (
                <Link className="teacher-academy-button teacher-academy-button--light" to="/contact-us">
                  Contact Us
                </Link>
              ) : (
                <Link className="teacher-academy-button teacher-academy-button--light" to="/teacher-academy">
                  Explore Program
                </Link>
              )}
            </div>
          </div>
          <div className="teacher-academy-hero__art">
            <img src="/PROGRAM_TEACHERS_ACADEMY.png" alt="Books and a chalkboard representing teacher education" />
          </div>
        </div>

        <div className="teacher-academy-features" aria-label="Teacher Academy learning features">
          {learningFeatures.map((feature) => (
            <article className={`teacher-academy-feature teacher-academy-feature--${feature.tone}`} key={feature.title}>
              <span className="teacher-academy-feature__icon">
                <i className={`fas ${feature.icon}`} aria-hidden="true" />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>

        <section className="teacher-academy-exams" id="teacher-academy-exam-preparation">
          <div className="teacher-academy-section-heading">
            <div>
              <span className="teacher-academy-section-kicker">PLAN YOUR NEXT STEP</span>
              <h2>Exam Preparation</h2>
            </div>
            <Link to="/?teachersAcademy=details">
              View All <i className="fas fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>

          <div className="teacher-academy-exam-grid">
            <Link className="teacher-academy-exam-card teacher-academy-exam-card--tet" to="/?teachersAcademy=details">
              <span className="teacher-academy-exam-card__icon">
                <i className="fas fa-map-marked-alt" aria-hidden="true" />
              </span>
              <span className="teacher-academy-exam-card__copy">
                <strong>TET</strong>
                <span>Telangana Teacher Eligibility Test</span>
              </span>
              <i className="fas fa-arrow-right teacher-academy-exam-card__arrow" aria-hidden="true" />
            </Link>
            <Link className="teacher-academy-exam-card teacher-academy-exam-card--dsc" to="/?teachersAcademy=details">
              <span className="teacher-academy-exam-card__icon">
                <i className="fas fa-user-edit" aria-hidden="true" />
              </span>
              <span className="teacher-academy-exam-card__copy">
                <strong>DSC</strong>
                <span>District Selection Committee</span>
              </span>
              <i className="fas fa-arrow-right teacher-academy-exam-card__arrow" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="teacher-academy-promise" aria-label="Teacher Academy program benefits">
          <div className="teacher-academy-promise__title">
            <i className="fas fa-trophy" aria-hidden="true" />
            <h2>Achieve Your Teaching Dream</h2>
          </div>
          <ul>
            <li><i className="fas fa-check-circle" aria-hidden="true" /> Expert faculty</li>
            <li><i className="fas fa-check-circle" aria-hidden="true" /> Structured curriculum</li>
            <li><i className="fas fa-check-circle" aria-hidden="true" /> Practice and assessment</li>
            <li><i className="fas fa-check-circle" aria-hidden="true" /> Exam-focused preparation</li>
          </ul>
        </section>

        <section className="teacher-academy-pathways" aria-labelledby="teacher-academy-pathways-title">
          <div className="teacher-academy-section-heading">
            <div>
              <span className="teacher-academy-section-kicker">GROW WITH PURPOSE</span>
              <h2 id="teacher-academy-pathways-title">Teaching Career Pathways</h2>
            </div>
            <Link to="/?teachersAcademy=register">
              Get Started <i className="fas fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="teacher-academy-pathway-grid">
            {careerPaths.map((path) => (
              <article className={`teacher-academy-pathway teacher-academy-pathway--${path.tone}`} key={path.title}>
                <span className="teacher-academy-pathway__icon">
                  <i className={`fas ${path.icon}`} aria-hidden="true" />
                </span>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
              </article>
            ))}
          </div>
        </section>
        </div>
      </section>
      {isSubpage && <TeacherAcademyReferenceSections />}
    </>
  );
};

export default TeacherAcademyShowcase;
