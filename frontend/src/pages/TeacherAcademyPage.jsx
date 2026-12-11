import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import Seo from '../components/Seo';
import TeacherAcademyShowcase from '../components/TeacherAcademyShowcase';

const TeacherAcademyPage = () => (
  <main className="teacher-academy-page">
    <Seo
      title="Teacher Academy — Give Laurels Foundation of India"
      description="Explore Teacher Academy learning support for TET, DSC and school careers, including study material, practice, live sessions and mentorship."
      path="/teacher-academy"
    />
    <Link className="teacher-academy-back" to="/programs">
      <FaArrowLeft aria-hidden="true" />
      Back to Programs
    </Link>
    <TeacherAcademyShowcase isSubpage />
  </main>
);

export default TeacherAcademyPage;
