
import React from 'react';
import { CalendarDays, Leaf, Users, Sprout, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Events() {
  const eventTypes = [
    {
      icon: <Leaf size={27} />,
      title: 'Environmental Campaigns',
      description:
        'Awareness campaigns that encourage individuals to adopt environmentally responsible habits.',
    },
    {
      icon: <Sprout size={27} />,
      title: 'Workshops & Activities',
      description:
        'Interactive sessions that introduce practical ideas for sustainability and conservation.',
    },
    {
      icon: <Users size={27} />,
      title: 'Community Engagement',
      description:
        'Opportunities to bring people together and encourage collective environmental action.',
    },
  ];

  return (
    <main className="events-page">
      <section className="events-hero">
        <div className="events-hero-content">
          <span className="section-tag">WHAT WE DO TOGETHER</span>
          <h1>Events & Activities</h1>
          <p>
            Bringing sustainability to life through awareness, creativity,
            collaboration and meaningful action.
          </p>
          <Link to="/get-involved" className="primary-button">
            Be a Part of Our Events <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="events-intro">
        <span className="section-tag">LEARN. PARTICIPATE. INSPIRE.</span>
        <h2>Creating Impact Through Experiences</h2>
        <p>
          At GreenSphere, we believe that environmental awareness becomes
          meaningful when people come together and take action. Our activities
          aim to make sustainability engaging, accessible and practical.
        </p>
      </section>

      <section className="events-types">
        <div className="section-heading">
          <span className="section-tag">OUR ACTIVITIES</span>
          <h2>What You Can Expect</h2>
        </div>

        <div className="events-types-grid">
          {eventTypes.map((event, index) => (
            <article className="event-type-card" key={index}>
              <div className="event-type-icon">{event.icon}</div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="events-updates">
        <div className="events-updates-icon">
          <CalendarDays size={35} />
        </div>
        <span className="section-tag">STAY CONNECTED</span>
        <h2>Our Event Updates</h2>
        <p>
          We're preparing this space to showcase GreenSphere's events,
          workshops, campaigns and memorable moments. Check back for updates!
        </p>
        <Link to="/gallery" className="text-link">
          Explore Our Gallery <ArrowRight size={17} />
        </Link>
      </section>

      <section className="events-cta">
        <h2>Want to Make a Difference?</h2>
        <p>
          Join GreenSphere and be part of activities that encourage a greener
          and more sustainable tomorrow.
        </p>
        <Link to="/get-involved" className="primary-button">
          Get Involved <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Events;
