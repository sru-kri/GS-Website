
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ArrowRight,
  UserRound,
  GraduationCap,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import teamTenures from '../data/teamMembers';

function Team() {
  const sortedTenures = [...teamTenures].sort((a, b) => {
    const yearA = Number(a.tenure.split('-')[0]);
    const yearB = Number(b.tenure.split('-')[0]);
    return yearB - yearA;
  });

  const [expandedTenure, setExpandedTenure] = useState(
    sortedTenures[0]?.tenure || ''
  );

  const activeTenure = sortedTenures.find(
    (item) => item.tenure === expandedTenure
  );

  const handleTenureClick = (tenure) => {
    setExpandedTenure((current) =>
      current === tenure ? '' : tenure
    );
  };

  return (
    <main className="team-page">

      {/* Hero Section */}
      <section className="team-hero">
        <div className="team-hero-content">
          <span className="section-tag">
            THE PEOPLE BEHIND THE CHANGE
          </span>

          <h1>Meet Our Team</h1>

          <p>
            Meet the passionate individuals working together
            to inspire environmental awareness and create
            a more sustainable tomorrow.
          </p>

          <Link to="/get-involved" className="primary-button">
            Join Our Community
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="team-intro">
        <div className="team-intro-icon">
          <Users size={30} />
        </div>

        <span className="section-tag">
          UNITED BY A PURPOSE
        </span>

        <h2>People. Passion. Purpose.</h2>

        <p>
          GreenSphere is driven by individuals who believe that
          meaningful environmental change begins with collective
          responsibility, creativity and consistent action.
          Together, we work towards building a greener community.
        </p>
      </section>

      {/* Tenure-wise Team Members */}
      <section className="team-members-section">

        <div className="team-section-heading">
          <span className="section-tag">OUR PEOPLE</span>

          <h2>The GreenSphere Team</h2>

          <p>
            Explore the leadership teams across different tenures
            and discover the people behind GreenSphere.
          </p>
        </div>

        <div className="team-tenure-container">

          <h3 className="team-tenure-heading">
            Select Tenure
          </h3>

          {sortedTenures.length > 0 ? (
            sortedTenures.map((tenureGroup) => {
              const isExpanded =
                expandedTenure === tenureGroup.tenure;

              return (
                <div
                  className={`team-tenure-item ${
                    isExpanded ? 'active' : ''
                  }`}
                  key={tenureGroup.tenure}
                >

                  <button
                    type="button"
                    className="team-tenure-toggle"
                    onClick={() =>
                      handleTenureClick(tenureGroup.tenure)
                    }
                    aria-expanded={isExpanded}
                  >
                    <span className="team-tenure-title">
                      {isExpanded ? (
                        <ChevronDown size={20} />
                      ) : (
                        <ChevronRight size={20} />
                      )}

                      {tenureGroup.tenure}
                    </span>

                    {isExpanded && (
                      <span className="team-tenure-selected">
                        Selected
                      </span>
                    )}
                  </button>

                  {isExpanded && (
                    <div className="team-tenure-content">

                      <div className="team-member-count">
                        <Users size={17} />
                        <span>
                          {tenureGroup.members.length} Team Members
                        </span>
                      </div>

                      <div className="team-grid">
                        {tenureGroup.members.map((member) => (
                          <article
                            className="team-card"
                            key={member.id}
                          >

                            <div className="team-image">
                              {member.image ? (
                                <img
                                  src={member.image}
                                  alt={member.name}
                                  loading="lazy"
                                />
                              ) : (
                                <div className="team-image-placeholder">
                                  <UserRound
                                    size={55}
                                    strokeWidth={1.3}
                                  />
                                </div>
                              )}
                            </div>

                            <div className="team-card-content">

                              <span className="team-role">
                                {member.role}
                              </span>

                              <h3>{member.name}</h3>

                              {member.branch && (
                                <div className="team-branch">
                                  <GraduationCap size={17} />
                                  <span>{member.branch}</span>
                                </div>
                              )}

                            </div>
                          </article>
                        ))}
                      </div>

                    </div>
                  )}

                </div>
              );
            })
          ) : (
            <div className="team-empty-state">
              <div className="team-empty-icon">
                <Users size={35} />
              </div>

              <h3>Our Team Profiles Are Coming Soon</h3>

              <p>
                Team member details and photographs
                will be added here soon.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Call to Action */}
      <section className="team-cta">
        <span className="section-tag">GROW WITH US</span>

        <h2>Be a Part of GreenSphere</h2>

        <p>
          Share your ideas, contribute your skills and work
          alongside people who care about the environment.
          Every contribution makes a difference.
        </p>

        <Link to="/get-involved" className="primary-button">
          Get Involved
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Team;
