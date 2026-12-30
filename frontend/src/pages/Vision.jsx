
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Globe2,
  Trees,
  Users,
  Sprout,
  ArrowRight
} from 'lucide-react';

function Vision() {
  const visionGoals = [
    {
      icon: <Globe2 size={28} />,
      title: 'Environmentally Conscious Society',
      description: 'Build a community that understands environmental challenges and makes responsible choices.'
    },
    {
      icon: <Trees size={28} />,
      title: 'A Greener Environment',
      description: 'Encourage conservation of natural resources, biodiversity and green spaces.'
    },
    {
      icon: <Users size={28} />,
      title: 'Collective Responsibility',
      description: 'Inspire students and communities to work together towards sustainable development.'
    },
    {
      icon: <Sprout size={28} />,
      title: 'Sustainable Future',
      description: 'Promote long-term thinking and environmentally responsible practices for generations to come.'
    }
  ];

  return (
    <main className="purpose-page">

      <section className="purpose-hero vision-hero">
        <div className="purpose-hero-overlay"></div>
        <div className="purpose-hero-content">
          <span>THE FUTURE WE IMAGINE</span>
          <h1>Our <em>Vision</em></h1>
          <p>
            Envisioning a world where sustainability is
            not just an idea, but a way of life.
          </p>
          <Link to="/about">Home / About / Vision</Link>
        </div>
      </section>

      <section className="vision-statement">
        <div className="vision-symbol">
          <Globe2 size={42} />
        </div>

        <span className="section-eyebrow">OUR ASPIRATION</span>

        <h2>
          A future where people and nature thrive together
          in harmony.
        </h2>

        <p>
          We envision an environmentally conscious community
          that values natural resources, embraces sustainable
          practices and takes collective responsibility for
          protecting our planet.
        </p>
      </section>

      <section className="vision-goals">
        <div className="section-heading">
          <span className="section-eyebrow">THE FUTURE WE WORK TOWARDS</span>
          <h2>Our Vision for Tomorrow</h2>
          <p>
            Building a better tomorrow through awareness,
            responsibility and collective action.
          </p>
        </div>

        <div className="mission-grid">
          {visionGoals.map((goal) => (
            <article className="mission-card" key={goal.title}>
              <div className="mission-card-icon">{goal.icon}</div>
              <h3>{goal.title}</h3>
              <p>{goal.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="vision-quote">
        <Leaf size={35} />
        <h2>
          "The future depends on the choices we make today."
        </h2>
        <p>Think sustainably. Act responsibly. Grow together.</p>
      </section>

      <section className="mission-bottom">
        <h2>Let's create a greener tomorrow.</h2>
        <p>Be part of the change we wish to see.</p>
        <Link to="/get-involved">
          Join GreenSphere <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Vision;
