
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Users,
  HandHeart,
  Lightbulb,
  Megaphone,
  ArrowRight,
  Sprout
} from 'lucide-react';

const opportunities = [
  {
    icon: HandHeart,
    title: 'Volunteer With Us',
    description:
      'Take part in sustainability drives, environmental campaigns and activities that create a positive impact.'
  },
  {
    icon: Users,
    title: 'Participate in Events',
    description:
      'Join workshops, competitions, awareness sessions and interactive activities organised by GreenSphere.'
  },
  {
    icon: Lightbulb,
    title: 'Share Your Ideas',
    description:
      'Have an idea for a greener campus? Bring your creativity and help us turn meaningful ideas into action.'
  },
  {
    icon: Megaphone,
    title: 'Spread Awareness',
    description:
      'Help promote environmentally responsible habits and encourage others to make sustainable choices.'
  }
];

function GetInvolved() {
  return (
    <main className="get-involved-page">
      <section className="get-involved-hero">
        <div className="get-involved-hero-content">
          <span className="section-tag">
            <Leaf size={16} /> Be Part of the Change
          </span>

          <h1>
            Get Involved. <br />
            <span>Grow a Greener Tomorrow.</span>
          </h1>

          <p>
            Every small action contributes to a healthier planet.
            Join GreenSphere and become a part of a community
            working towards a more sustainable future.
          </p>

          <a href="#ways-to-contribute" className="primary-button">
            Explore Opportunities <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="get-involved-intro">
        <span className="section-tag">Make an Impact</span>
        <h2>There Is a Place for Everyone</h2>
        <p>
          You don't need to be an environmental expert to make
          a difference. Your time, creativity, ideas and enthusiasm
          can help create meaningful change.
        </p>
      </section>

      <section
        className="involvement-section"
        id="ways-to-contribute"
      >
        <div className="section-heading">
          <span className="section-tag">Get Started</span>
          <h2>Ways to Contribute</h2>
          <p>
            Discover how you can participate and contribute
            to GreenSphere's sustainability initiatives.
          </p>
        </div>

        <div className="involvement-grid">
          {opportunities.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="involvement-card" key={index}>
                <div className="involvement-icon">
                  <Icon size={27} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="involvement-banner">
        <div className="involvement-banner-icon">
          <Sprout size={38} />
        </div>

        <div>
          <h2>Small Actions Can Create Big Change</h2>
          <p>
            Be curious, take initiative and become a part of
            the movement towards a sustainable tomorrow.
          </p>
        </div>
      </section>

      <section className="get-involved-bottom">
        <span className="section-tag">Let's Make It Happen</span>
        <h2>Ready to Make a Difference?</h2>
        <p>
          Explore our activities and initiatives, and find
          opportunities to contribute to a greener campus.
        </p>

        <div className="get-involved-buttons">
          <Link to="/events" className="primary-button">
            Explore Events <ArrowRight size={18} />
          </Link>

          <Link to="/initiatives" className="secondary-button">
            Our Initiatives
          </Link>
        </div>
      </section>
    </main>
  );
}

export default GetInvolved;
