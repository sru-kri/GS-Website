
import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Linkedin, ArrowRight, Leaf } from 'lucide-react';
import teamMembers from '../data/teamMembers';

function Team() {
  return (
    <main className="team-page">

      <section className="team-hero">
        <div className="team-hero-content">
          <span className="section-tag">THE PEOPLE BEHIND THE CHANGE</span>
          <h1>Meet Our Team</h1>
          <p>
            A community of passionate individuals working together
            to encourage environmental awareness and sustainability.
          </p>
          <Link to="/get-involved" className="primary-button">
            Join Our Community <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="team-intro">
        <div className="team-intro-icon">
          <Users size={30} />
        </div>
        <span className="section-tag">UNITED BY A PURPOSE</span>
        <h2>People. Passion. Purpose.</h2>
        <p>
          GreenSphere is driven by individuals who believe that
          meaningful environmental change begins with collective
          responsibility, creativity and consistent action.
        </p>
      </section>

      <section className="team-members-section">
        <div className="team-section-heading">
          <span className="section-tag">OUR PEOPLE</span>
          <h2>The GreenSphere Team</h2>
          <p>
            Get to know the people contributing to our community.
          </p>
        </div>

        {teamMembers.length > 0 ? (
          <div className="team-grid">
            {teamMembers.map((member) => (
              <article className="team-card" key={member.id}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>

                <div className="team-card-content">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p>{member.bio}</p>

                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="team-social-link"
                      aria-label={`${member.name} LinkedIn profile`}
                    >
                      <Linkedin size={19} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="team-empty-state">
            <div className="team-empty-icon">
              <Leaf size={35} />
            </div>
            <h3>Our Team Profiles Are Coming Soon</h3>
            <p>
              We're preparing the team section. Member photographs,
              names and designations will be added here soon.
            </p>
          </div>
        )}
      </section>

      <section className="team-cta">
        <span className="section-tag">GROW WITH US</span>
        <h2>Be a Part of GreenSphere</h2>
        <p>
          Share your ideas, contribute your skills and work
          alongside people who care about the environment.
        </p>
        <Link to="/get-involved" className="primary-button">
          Get Involved <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Team;
