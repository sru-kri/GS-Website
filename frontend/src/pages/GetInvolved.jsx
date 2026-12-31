
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  HandHeart,
  Lightbulb,
  Megaphone,
  ArrowRight,
  Sprout,
  CalendarDays,
  HeartHandshake
} from 'lucide-react';

const opportunities = [
  {
    icon: HandHeart,
    title: 'Volunteer With Us',
    description:
      'Take part in sustainability drives, environmental campaigns and activities that create a positive impact.',
    number: '01'
  },
  {
    icon: Users,
    title: 'Participate in Events',
    description:
      'Join workshops, competitions, awareness sessions and interactive activities organised by GreenSphere.',
    number: '02'
  },
  {
    icon: Lightbulb,
    title: 'Share Your Ideas',
    description:
      'Have an idea for a greener campus? Bring your creativity and help us turn meaningful ideas into action.',
    number: '03'
  },
  {
    icon: Megaphone,
    title: 'Spread Awareness',
    description:
      'Help promote environmentally responsible habits and encourage others to make sustainable choices.',
    number: '04'
  }
];

function GetInvolved() {
  return (
    <main className="get-involved-page">

      {/* Hero Section */}
      <section className="get-involved-hero">
        <div className="get-involved-hero-content">

          <span className="section-tag">
            BE PART OF THE CHANGE
          </span>

          <h1>
            Get Involved.
            <br />
            <span>Grow a Greener Tomorrow.</span>
          </h1>

          <p>
            Every small action contributes to a healthier planet.
            Join GreenSphere and become part of a community
            working towards a more sustainable future.
          </p>

          <a
            href="#ways-to-contribute"
            className="primary-button"
          >
            Explore Opportunities
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* Introduction */}
      <section className="get-involved-intro">

        <span className="section-tag">
          MAKE AN IMPACT
        </span>

        <h2>There Is a Place for Everyone</h2>

        <p>
          You don't need to be an environmental expert to make
          a difference. Your time, creativity, ideas and enthusiasm
          can help create meaningful change.
        </p>

      </section>

      {/* Opportunities */}
      <section
        className="involvement-section"
        id="ways-to-contribute"
      >

        <div className="section-heading">

          <span className="section-tag">
            GET STARTED
          </span>

          <h2>Ways to Contribute</h2>

          <p>
            Discover how you can participate and contribute
            to GreenSphere's sustainability initiatives.
          </p>

        </div>

        <div className="involvement-grid">

          {opportunities.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="involvement-card"
                key={item.title}
              >

                <div className="involvement-card-top">
                  <div className="involvement-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="involvement-number">
                    {item.number}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="involvement-card-bottom">
                  <span>Be part of the change</span>
                  <ArrowRight size={18} />
                </div>

              </article>
            );
          })}

        </div>
      </section>

      {/* Motivation Banner */}
      <section className="involvement-banner">

        <div className="involvement-banner-icon">
          <Sprout size={38} />
        </div>

        <div className="involvement-banner-content">

          <h2>Small Actions Can Create Big Change</h2>

          <p>
            Be curious, take initiative and become a part of
            the movement towards a sustainable tomorrow.
          </p>

        </div>

      </section>

      {/* Final CTA */}
      <section className="get-involved-bottom">

        <span className="section-tag">
          LET'S MAKE IT HAPPEN
        </span>

        <h2>Ready to Make a Difference?</h2>

        <p>
          Explore our activities and initiatives, and find
          opportunities to contribute to a greener campus.
        </p>

        <div className="get-involved-buttons">

          <Link to="/events" className="primary-button">
            <CalendarDays size={18} />
            Explore Events
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/initiatives"
            className="secondary-button"
          >
            <HeartHandshake size={18} />
            Our Initiatives
          </Link>

        </div>

      </section>

    </main>
  );
}

export default GetInvolved;
