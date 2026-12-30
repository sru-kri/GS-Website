
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  Recycle,
  TreePine,
  GraduationCap,
  Users,
  Lightbulb,
  Droplets,
  ArrowRight
} from 'lucide-react';

function Objectives() {
  const objectives = [
    {
      icon: <GraduationCap size={27} />,
      title: 'Environmental Education',
      description: 'Promote environmental knowledge and awareness through educational activities and interactive sessions.'
    },
    {
      icon: <Recycle size={27} />,
      title: 'Sustainable Practices',
      description: 'Encourage waste reduction, recycling, reuse and responsible consumption.'
    },
    {
      icon: <TreePine size={27} />,
      title: 'Nature Conservation',
      description: 'Create awareness about biodiversity, plantation and the protection of natural ecosystems.'
    },
    {
      icon: <Droplets size={27} />,
      title: 'Resource Conservation',
      description: 'Promote responsible use of water, energy and other natural resources.'
    },
    {
      icon: <Users size={27} />,
      title: 'Community Participation',
      description: 'Engage students and communities in environmental campaigns and collaborative initiatives.'
    },
    {
      icon: <Lightbulb size={27} />,
      title: 'Innovative Solutions',
      description: 'Encourage creative ideas and green technology that can contribute to sustainability.'
    }
  ];

  return (
    <main className="purpose-page">

      <section className="purpose-hero objectives-hero">
        <div className="purpose-hero-overlay"></div>
        <div className="purpose-hero-content">
          <span>OUR GOALS AND COMMITMENTS</span>
          <h1>Our <em>Objectives</em></h1>
          <p>
            Turning our commitment to sustainability
            into clear goals and meaningful action.
          </p>
          <Link to="/about">Home / About / Objectives</Link>
        </div>
      </section>

      <section className="objectives-intro">
        <div className="objectives-icon">
          <Sprout size={42} />
        </div>

        <span className="section-eyebrow">WHAT WE STRIVE FOR</span>

        <h2>Small actions. Meaningful objectives. Lasting impact.</h2>

        <p>
          GreenSphere aims to encourage environmental
          responsibility through awareness, participation
          and practical initiatives. Our objectives guide
          the activities and efforts we undertake as a
          sustainability community.
        </p>
      </section>

      <section className="objectives-section">
        <div className="section-heading">
          <span className="section-eyebrow">OUR KEY OBJECTIVES</span>
          <h2>What We Aim to Achieve</h2>
          <p>
            Six important areas that guide our sustainability efforts.
          </p>
        </div>

        <div className="objectives-grid">
          {objectives.map((item, index) => (
            <article className="objective-card" key={item.title}>
              <span className="objective-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="objective-icon">{item.icon}</div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="objectives-bottom">
        <h2>Every objective begins with action.</h2>
        <p>
          Explore our activities and see how we work
          towards a more sustainable future.
        </p>

        <Link to="/events">
          Explore Our Events <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Objectives;

