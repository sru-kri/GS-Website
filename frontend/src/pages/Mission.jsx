
import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Sprout, Recycle, Globe2, Heart, ArrowRight } from 'lucide-react';

function Mission() {
  const commitments = [
    {
      icon: <Sprout size={28} />,
      title: 'Promote Sustainability',
      description: 'Encourage environmentally responsible habits and sustainable lifestyles.'
    },
    {
      icon: <Globe2 size={28} />,
      title: 'Spread Awareness',
      description: 'Educate and engage people on environmental challenges and solutions.'
    },
    {
      icon: <Recycle size={28} />,
      title: 'Encourage Action',
      description: 'Promote practical initiatives around waste reduction, recycling and conservation.'
    },
    {
      icon: <Heart size={28} />,
      title: 'Build Community',
      description: 'Bring people together to participate in meaningful environmental activities.'
    }
  ];

  return (
    <main className="purpose-page">
      <section className="purpose-hero">
        <div className="purpose-hero-overlay"></div>
        <div className="purpose-hero-content">
          <span>WHAT DRIVES US</span>
          <h1>Our <em>Mission</em></h1>
          <p>
            Inspiring individuals to care for the environment
            and turn sustainable thinking into meaningful action.
          </p>
          <Link to="/about">Home / About / Mission</Link>
        </div>
      </section>

      <section className="mission-statement">
        <div className="mission-symbol">
          <Leaf size={42} />
        </div>
        <span className="section-eyebrow">OUR PURPOSE</span>
        <h2>
          To inspire change, encourage responsibility and
          create a culture of sustainability.
        </h2>
        <p>
          Through awareness, collaboration and action, GreenSphere
          aims to make environmental consciousness an integral
          part of everyday life.
        </p>
      </section>

      <section className="mission-commitments">
        <div className="section-heading">
          <span className="section-eyebrow">HOW WE WORK TOWARDS IT</span>
          <h2>Our Commitments</h2>
        </div>

        <div className="mission-grid">
          {commitments.map((item) => (
            <article className="mission-card" key={item.title}>
              <div className="mission-card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mission-bottom">
        <h2>Change begins with a single step.</h2>
        <p>Let's take that step together.</p>
        <Link to="/get-involved">
          Get Involved <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Mission;
