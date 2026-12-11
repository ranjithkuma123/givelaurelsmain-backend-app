import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import Seo from '../components/Seo';
import './ScienceProjectPage.css';

const projectFeatures = [
  {
    icon: 'fa-flask',
    title: 'Hands-on Experiments',
    description: 'Explore science through guided activities.',
    tone: 'blue',
  },
  {
    icon: 'fa-atom',
    title: 'Science Models',
    description: 'Turn classroom concepts into working models.',
    tone: 'gold',
  },
  {
    icon: 'fa-robot',
    title: 'Innovation & Robotics',
    description: 'Create practical solutions with technology.',
    tone: 'purple',
  },
  {
    icon: 'fa-seedling',
    title: 'Environmental Projects',
    description: 'Apply science to sustainability challenges.',
    tone: 'green',
  },
  {
    icon: 'fa-chalkboard-teacher',
    title: 'Mentor Guidance',
    description: 'Build your project with expert support.',
    tone: 'pink',
  },
  {
    icon: 'fa-chart-bar',
    title: 'Project Showcase',
    description: 'Present your ideas and demonstrate your work.',
    tone: 'cyan',
  },
];

const projectSteps = [
  { icon: 'fa-clipboard-list', title: 'Choose a Project', tone: 'blue' },
  { icon: 'fa-tools', title: 'Build with Guidance', tone: 'purple' },
  { icon: 'fa-chart-bar', title: 'Present Your Innovation', tone: 'green' },
];

const ScienceProjectPage = () => (
  <main className="science-project-page">
    <Seo
      title="Science Project Program — Give Laurels Foundation of India"
      description="Explore, experiment and innovate through hands-on science projects, models, robotics and mentor-guided learning for school students."
      path="/science-project-program"
    />
    <Link className="science-project-back" to="/programs">
      <FaArrowLeft aria-hidden="true" />
      Back to Programs
    </Link>

    <div className="science-project-content">
      <section className="science-project-hero" aria-labelledby="science-project-title">
        <div className="science-project-hero__copy">
          <span className="science-project-eyebrow">
            <i className="fas fa-flask" aria-hidden="true" />
            Science Project Program
          </span>
          <h1 id="science-project-title">
            Explore. Experiment.
            <span> Innovate.</span>
          </h1>
          <p>Hands-on science learning, creativity, and practical problem-solving.</p>
        </div>
        <div className="science-project-hero__art" role="img" aria-label="Science equipment and project ideas">
          <div className="science-project-hero__orbit science-project-hero__orbit--one">
            <i className="fas fa-microscope" aria-hidden="true" />
          </div>
          <div className="science-project-hero__orbit science-project-hero__orbit--two">
            <i className="fas fa-atom" aria-hidden="true" />
          </div>
          <div className="science-project-hero__orbit science-project-hero__orbit--three">
            <i className="fas fa-lightbulb" aria-hidden="true" />
          </div>
          <div className="science-project-hero__lab">
            <i className="fas fa-flask" aria-hidden="true" />
            <i className="fas fa-vial" aria-hidden="true" />
            <i className="fas fa-robot" aria-hidden="true" />
          </div>
          <span>Explore · Experiment · Innovate</span>
        </div>
      </section>

      <section className="science-project-features" id="science-project-features" aria-label="Program activities">
        {projectFeatures.map((feature) => (
          <article className={`science-project-feature science-project-feature--${feature.tone}`} key={feature.title}>
            <span className="science-project-feature__icon">
              <i className={`fas ${feature.icon}`} aria-hidden="true" />
            </span>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="science-project-how" id="science-project-how-it-works" aria-labelledby="science-project-how-title">
        <div className="science-project-section-heading">
          <span className="science-project-section-heading__icon">
            <i className="fas fa-cog" aria-hidden="true" />
          </span>
          <h2 id="science-project-how-title">How It Works</h2>
        </div>
        <div className="science-project-steps">
          {projectSteps.map((step, index) => (
            <React.Fragment key={step.title}>
              <article className={`science-project-step science-project-step--${step.tone}`}>
                <span className="science-project-step__number">{index + 1}</span>
                <i className={`fas ${step.icon}`} aria-hidden="true" />
                <h3>{step.title}</h3>
              </article>
              {index < projectSteps.length - 1 && (
                <i className="fas fa-chevron-right science-project-step__separator" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="science-project-audience" aria-labelledby="science-project-audience-title">
        <div className="science-project-audience__art" aria-hidden="true">
          <i className="fas fa-user-graduate" />
          <i className="fas fa-user-graduate" />
        </div>
        <div className="science-project-audience__copy">
          <h2 id="science-project-audience-title">
            <i className="fas fa-users" aria-hidden="true" />
            Who Can Participate?
          </h2>
          <p>
            School students interested in science, innovation, and real-world problem-solving can participate.
          </p>
        </div>
      </section>

      <div className="science-project-actions">
        <a className="science-project-action science-project-action--primary" href="#science-project-features">
          <i className="fas fa-rocket" aria-hidden="true" />
          Explore Projects
          <i className="fas fa-arrow-right" aria-hidden="true" />
        </a>
        <a
          className="science-project-action science-project-action--secondary"
          href="mailto:info@givelaurelsfoundation.com?subject=Science%20Project%20Program%20Registration"
        >
          <i className="fas fa-users" aria-hidden="true" />
          Join Program
        </a>
      </div>
    </div>
  </main>
);

export default ScienceProjectPage;
