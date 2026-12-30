
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Sprout,
  Recycle,
  Globe2,
  ArrowRight,
  HeartHandshake
} from 'lucide-react';

function About() {
  const activities = [
    {
      icon: <Sprout size={28} />,
      title: 'Environmental Awareness',
      description: 'Encouraging responsible environmental practices through awareness campaigns and educational activities.'
    },
    {
      icon: <Recycle size={28} />,
      title: 'Waste Management',
      description: 'Promoting recycling, reuse and responsible waste management.'
    },
    {
      icon: <Globe2 size={28} />,
      title: 'Climate Action',
      description: 'Building awareness about climate challenges and sustainable lifestyles.'
    },
    {
      icon: <HeartHandshake size={28} />,
      title: 'Community Engagement',
      description: 'Bringing students and communities together to contribute towards a greener environment.'
    }
  ];

  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <span>GET TO KNOW US</span>
          <h1>About <em>GreenSphere</em></h1>
          <p>
            A community of changemakers working towards
            a more sustainable and environmentally
            conscious tomorrow.
          </p>
          <Link to="/" className="about-breadcrumb">
            Home <ArrowRight size={15} /> About Us
          </Link>
        </div>
      </section>

      <section className="about-introduction">
        <div className="about-intro-image">
          <img
            src="/images/forest.jpg"
            alt="Green forest representing sustainability"
          />
          <div className="about-image-note">
            <Leaf size={20} />
            <span>Growing together for the planet</span>
          </div>
        </div>

        <div className="about-intro-text">
          <span className="section-eyebrow">WHO WE ARE</span>
          <h2>
            More than a club.
            <span> A movement for change.</span>
          </h2>

          <p>
            GreenSphere is the Eco Sustainability Club of
            Indira Gandhi Delhi Technical University for Women
            (IGDTUW).
          </p>

          <p>
            We aim to encourage environmental responsibility
            and sustainable thinking among students through
            awareness initiatives, interactive activities,
            workshops and community engagement.
          </p>

          <p>
            We believe that creating a greener future begins
            with informed individuals and collective action.
          </p>
        </div>
      </section>

      <section className="about-purpose">
        <div className="about-purpose-heading">
          <span className="section-eyebrow">OUR IDENTITY</span>
          <h2>Understanding our purpose</h2>
          <p>
            Discover the principles that guide our journey
            towards sustainability.
          </p>
        </div>

        <div className="about-purpose-grid">
          <Link to="/mission" className="purpose-card">
            <span>01</span>
            <Leaf size={30} />
            <h3>Our Mission</h3>
            <p>Understand what drives our environmental initiatives.</p>
            <ArrowRight size={20} />
          </Link>

          <Link to="/vision" className="purpose-card">
            <span>02</span>
            <Globe2 size={30} />
            <h3>Our Vision</h3>
            <p>Explore the sustainable future we aspire to create.</p>
            <ArrowRight size={20} />
          </Link>

          <Link to="/objectives" className="purpose-card">
            <span>03</span>
            <Sprout size={30} />
            <h3>Our Objectives</h3>
            <p>Discover the goals behind our work and activities.</p>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="about-activities">
        <div className="about-activities-heading">
          <span className="section-eyebrow">WHAT WE DO</span>
          <h2>Turning environmental concern into action.</h2>
          <p>
            Our work focuses on creating awareness,
            encouraging participation and promoting
            sustainable practices.
          </p>
        </div>

        <div className="about-activities-grid">
          {activities.map((activity) => (
            <article className="about-activity-card" key={activity.title}>
              <div>{activity.icon}</div>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-bottom">
        <Leaf size={32} />
        <h2>Every small step can create a lasting impact.</h2>
        <p>Be part of a community that believes in making a difference.</p>
        <Link to="/get-involved">
          Be Part of GreenSphere <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default About;
