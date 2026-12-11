import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import axiosInstance from '../services/axiosConfig';
import '../App.css';
import '../styles/morePage.css';

const linkGroups = [
  {
    title: 'Policies and support',
    links: [
      { label: 'Privacy policy', href: '/privacy-policy' },
      { label: 'Terms and conditions', href: '/terms-and-conditions' },
      { label: 'Refund policy', href: '/refund-policy' },
      { label: 'Return policy', href: '/return-policy' },
    ],
  },
];

const certifications = [
  {
    badge: 'Quality Management',
    title: 'ISO 9001:2015 Certified',
    subtitle: 'Quality Management System (QMS)',
    code: 'ISO 9001:2015',
    preview: '/iso-9001.png',
    seal: '/ISO_21001.png',
    certificate: '3050260623151Q',
    issueDate: '23 June 2026',
    validUntil: '22 June 2029',
    pdf: '/GLF_ISO_9001.pdf',
    tone: 'gold',
  },
  {
    badge: 'Our Commitment',
    title: 'ISO 21001:2018 Certified',
    subtitle: 'Educational Organizations Management System (EOMS)',
    code: 'ISO 21001:2018',
    preview: '/iso-21001.png',
    seal: '/RQC.png',
    certificate: 'EMSEO2506-SHFS/404',
    issueDate: '25 June 2026',
    validUntil: '24 June 2029',
    pdf: '/GLF_ISO_21001.pdf',
    tone: 'blue',
  },
];

const sponsorshipBenefits = [
  { icon: 'fa-graduation-cap', text: 'Support student scholarships, education & skill development.' },
  { icon: 'fa-bullhorn', text: 'Brand visibility across Give Laurels national initiatives & events.' },
  { icon: 'fa-award', text: 'Official CSR recognition, certificates & impact reporting.' },
  { icon: 'fa-users', text: 'Empower youth, women & underprivileged communities across India.' },
];

const emptySponsorshipForm = {
  organizationName: '',
  contactPerson: '',
  designation: '',
  mobile: '',
  email: '',
  organizationAddress: '',
  category: '',
  contributionAmount: '',
  proposal: '',
};

const sponsorshipFields = [
  { name: 'organizationName', label: 'Sponsor / Organization Name', icon: 'fa-building', required: true },
  { name: 'contactPerson', label: 'Contact Person', icon: 'fa-user', required: true },
  { name: 'designation', label: 'Designation', icon: 'fa-briefcase', required: true },
  { name: 'mobile', label: 'Mobile Number', icon: 'fa-phone-alt', required: true, type: 'tel' },
  { name: 'email', label: 'Email Address', icon: 'fa-envelope', required: true, type: 'email' },
  { name: 'organizationAddress', label: 'Organization Address', icon: 'fa-map-marker-alt', required: true },
  { name: 'contributionAmount', label: 'Sponsorship Contribution (₹)', icon: 'fa-rupee-sign', required: true },
];

const MorePage = () => {
  const [sponsorshipForm, setSponsorshipForm] = useState(emptySponsorshipForm);
  const [sponsorshipStatus, setSponsorshipStatus] = useState({ submitting: false, success: '', error: '' });

  const updateSponsorshipField = (event) => {
    const { name, value } = event.target;
    setSponsorshipForm((form) => ({ ...form, [name]: value }));
  };

  const submitSponsorship = async (event) => {
    event.preventDefault();
    setSponsorshipStatus({ submitting: true, success: '', error: '' });
    try {
      await axiosInstance.post('/contact', {
        name: `${sponsorshipForm.contactPerson} (${sponsorshipForm.organizationName})`,
        email: sponsorshipForm.email,
        subject: `CSR Sponsorship Proposal — ${sponsorshipForm.category || 'General CSR'}`,
        message: [
          `Organization: ${sponsorshipForm.organizationName}`,
          `Contact Person: ${sponsorshipForm.contactPerson}`,
          `Designation: ${sponsorshipForm.designation}`,
          `Mobile: ${sponsorshipForm.mobile}`,
          `Address: ${sponsorshipForm.organizationAddress}`,
          `Category: ${sponsorshipForm.category}`,
          `Contribution (₹): ${sponsorshipForm.contributionAmount}`,
          `Proposal: ${sponsorshipForm.proposal}`,
        ].join(' | '),
        source: 'csr_sponsorship_section',
      });
      setSponsorshipForm(emptySponsorshipForm);
      setSponsorshipStatus({
        submitting: false,
        success: 'Thank you! Your proposal has been submitted. Our partnership team will reach out shortly.',
        error: '',
      });
    } catch (error) {
      setSponsorshipStatus({
        submitting: false,
        success: '',
        error: error.response?.data?.message || 'We could not submit your proposal. Please try again.',
      });
    }
  };

  return (
    <main className="mobile-hub-page mobile-more-page more-info-page">
      <Seo
        title="More — Give Laurels Foundation of India"
        description="Explore Give Laurels Foundation certifications, accreditations, CSR sponsorship opportunities, and support resources."
        path="/more"
      />
      <header className="mobile-hub-hero more-info-hero">
        <span className="mobile-hub-eyebrow">Here to help</span>
        <h1>More from Give Laurels</h1>
        <p>Organization information, ways to partner, and support resources.</p>
      </header>

      <section className="more-info-section more-iso-section" id="more-iso" aria-labelledby="more-iso-title">
        <header className="more-section-heading">
          <span className="more-section-eyebrow">Official Accreditations</span>
          <h2 id="more-iso-title">Our ISO <em>Certifications</em></h2>
          <p>Verified quality management and educational standards for Give Laurels Foundation of India.</p>
          <span className="more-title-divider" aria-hidden="true" />
        </header>
        <div className="more-iso-grid">
          {certifications.map((cert) => (
            <article className={`more-iso-card more-iso-card--${cert.tone}`} key={cert.code}>
              <span className="more-iso-ribbon" aria-hidden="true" />
              <div className="more-iso-card__heading">
                <span><i className={`fas ${cert.tone === 'gold' ? 'fa-award' : 'fa-graduation-cap'}`} /> {cert.badge}</span>
                <h3>{cert.title}</h3>
                <p>{cert.subtitle}</p>
              </div>
              <a className="more-iso-code" href={cert.pdf} target="_blank" rel="noopener noreferrer">
                <span className="more-iso-roundel">ISO</span>
                <span><strong>{cert.code}</strong><small>{cert.subtitle}</small></span>
                <i className="fas fa-chevron-right" aria-hidden="true" />
              </a>
              <a className="more-iso-preview" href={cert.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Open ${cert.code} certificate`}>
                <img src={cert.preview} alt={`${cert.code} certificate preview`} />
              </a>
              <div className="more-iso-details">
                <div className="more-iso-seal">
                  <strong>★ ISO Certified</strong>
                  <img src={cert.seal} alt="" />
                </div>
                <dl>
                  <div><dt>Certificate No:</dt><dd>{cert.certificate}</dd></div>
                  <div><dt>Issue Date:</dt><dd>{cert.issueDate}</dd></div>
                  <div><dt>Valid Until:</dt><dd>{cert.validUntil}</dd></div>
                </dl>
                <a className="more-iso-pdf" href={cert.pdf} target="_blank" rel="noopener noreferrer">
                  <i className="far fa-file-pdf" aria-hidden="true" /> View Certificate (PDF) →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="more-info-section more-csr-section" id="more-csr" aria-labelledby="more-csr-title">
        <div className="more-csr-shell">
          <header className="more-csr-brand">
            <img src="/FOUNDATION_LOGO.png" alt="Give Laurels Foundation of India" />
            <div>
              <h2>GIVE LAURELS FOUNDATION OF INDIA</h2>
              <p>★ A Non-Profit Organization Committed to Education, Skill Development &amp; Youth Empowerment ★</p>
            </div>
          </header>
          <div className="more-csr-contact">
            <span><i className="fas fa-map-marker-alt" /><strong>Address:</strong> 306, 3rd Floor, SPACE TREE, HUDA TECHNO ENCLAVE, Madhapur, Hyderabad - 500081</span>
            <span><i className="fas fa-phone-alt" /><strong>Phone:</strong> +91 8520097369</span>
            <span><i className="fas fa-envelope" /><strong>Email:</strong> givelaurelsfoundationofindia@gmail.com</span>
            <span><i className="fas fa-globe" /><strong>Website:</strong> www.givelaurelsfoundation.com</span>
          </div>
          <div className="more-csr-legal">
            <span><strong>PAN:</strong> AANCG0550D</span>
            <span><strong>CIN:</strong> U85500TS2026NPL216342</span>
            <span><strong>Registration No.:</strong> AANCG0550DE20261</span>
          </div>

          <div className="more-csr-content">
            <aside className="more-csr-benefits">
              <span className="more-csr-handshake"><i className="fas fa-handshake" /></span>
              <p>Partner With Us to Create Opportunities</p>
              <h3>CSR SPONSORSHIP</h3>
              <ul>
                {sponsorshipBenefits.map((benefit) => (
                  <li key={benefit.text}><i className={`fas ${benefit.icon}`} />{benefit.text}</li>
                ))}
              </ul>
              <div className="more-csr-promise">
                <img src="/mv_books.png" alt="" />
                <strong>Section 8 Non-Profit – ISO Certified</strong>
                <span>100% transparent CSR utilization toward scholarships, vocational training, and community welfare.</span>
              </div>
            </aside>

            <div className="more-csr-form-card">
              <header>
                <h3 id="more-csr-title">CSR SPONSORSHIP – REGISTRATION</h3>
                <p>Official CSR &amp; Corporate Sponsorship Portal — Give Laurels Foundation</p>
              </header>
              {sponsorshipStatus.success && <p className="more-csr-status more-csr-status--success" role="status">{sponsorshipStatus.success}</p>}
              {sponsorshipStatus.error && <p className="more-csr-status more-csr-status--error" role="alert">{sponsorshipStatus.error}</p>}
              <form onSubmit={submitSponsorship}>
                {sponsorshipFields.map((field) => (
                  <label className="more-csr-field" key={field.name}>
                    <span>{field.label} {field.required && <b>*</b>}</span>
                    <span className="more-csr-input-wrap">
                      <i className={`fas ${field.icon}`} aria-hidden="true" />
                      <input
                        name={field.name}
                        type={field.type || 'text'}
                        value={sponsorshipForm[field.name]}
                        onChange={updateSponsorshipField}
                        required={field.required}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    </span>
                  </label>
                ))}
                <label className="more-csr-field">
                  <span>Sponsorship Category <b>*</b></span>
                  <span className="more-csr-input-wrap">
                    <i className="fas fa-layer-group" aria-hidden="true" />
                    <select name="category" value={sponsorshipForm.category} onChange={updateSponsorshipField} required>
                      <option value="">Select sponsorship category</option>
                      <option>Title CSR Partner</option>
                      <option>Platinum Sponsor</option>
                      <option>Gold Sponsor</option>
                      <option>Silver Sponsor</option>
                      <option>Scholarship Fund Partner</option>
                      <option>Skill Development Partner</option>
                      <option>Community Impact Partner</option>
                    </select>
                  </span>
                </label>
                <label className="more-csr-field more-csr-field--full">
                  <span>Message / Sponsorship Proposal <b>*</b></span>
                  <textarea name="proposal" value={sponsorshipForm.proposal} onChange={updateSponsorshipField} rows="3" placeholder="Enter your message or sponsorship proposal..." required />
                </label>
                <button type="submit" disabled={sponsorshipStatus.submitting}>
                  <i className="fas fa-paper-plane" aria-hidden="true" />
                  {sponsorshipStatus.submitting ? 'Submitting...' : 'Submit CSR Sponsorship'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div className="mobile-more-groups">
        {linkGroups.map((group) => (
          <section className="mobile-more-group" key={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.href}>
                    <span>{link.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
};

export default MorePage;
