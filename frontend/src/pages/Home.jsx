
import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Leaf,
  Recycle,
  Sprout,
  Globe2,
  Users,
  MoveUpRight
} from 'lucide-react';

function Home() {
  const focusAreas = [
    {
      icon: <Sprout size={27} />,
      title: 'Biodiversity Conservation',
      description:
        'Encouraging the protection of nature, ecosystems and biodiversity.'
    },
    {
      icon: <Recycle size={27} />,
      title: 'Waste Management',
      description:
        'Promoting responsible waste disposal, recycling and reuse.'
    },
    {
      icon: <Globe2 size={27} />,
      title: 'Climate Awareness',
      description:
        'Creating awareness about climate change and sustainable living.'
    },
    {
      icon: <Leaf size={27} />,
      title: 'Green Technology',
      description:
        'Exploring innovative ideas and technology for a greener future.'
    }
  ];

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-tag">
            <Leaf size={15} /> IGDTUW ECO SUSTAINABILITY CLUB
          </span>

          <h1>
            Small Actions.
            <br />
            <span>Greener Tomorrow.</span>
          </h1>

          <p>
            Building a sustainable future through awareness,
            innovation and collective action. Let's make every
            action count for our planet.
          </p>

          <div className="hero-buttons">
            <Link to="/about" className="hero-primary-btn">
              Discover GreenSphere <ArrowRight size={18} />
            </Link>

            <Link to="/get-involved" className="hero-secondary-btn">
              Join Our Movement
            </Link>
          </div>
        </div>

        <div className="hero-bottom-text">
          <span>THINK GREEN. ACT GREEN. LIVE GREEN.</span>
          <span>01 — A SUSTAINABLE TOMORROW</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="home-intro">
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85"
            alt="Sunlight falling through a green forest"
          />
          <div className="intro-image-label">
            <Leaf size={20} />
            <span>For a greener tomorrow</span>
          </div>
        </div>

        <div className="intro-content">
          <span className="section-eyebrow">WHO WE ARE</span>

          <h2>
            Growing awareness.
            <br />
            <span>Creating impact.</span>
          </h2>

          <p>
            GreenSphere is the Eco Sustainability Club of
            Indira Gandhi Delhi Technical University for Women.
            We bring together students who care about the
            environment and believe in creating positive change.
          </p>

          <p>
            Through awareness campaigns, interactive events,
            workshops and community initiatives, we encourage
            everyone to take meaningful steps towards a
            sustainable future.
          </p>

          <Link to="/about" className="text-link">
            More About Us <MoveUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="home-focus">
        <div className="section-heading">
          <span className="section-eyebrow">WHAT WE CARE ABOUT</span>
          <h2>Our Focus Areas</h2>
          <p>
            Different causes, one shared goal — a healthier planet.
          </p>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <article className="focus-card" key={area.title}>
              <span className="focus-number">0{index + 1}</span>
              <div className="focus-icon">{area.icon}</div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <Leaf className="focus-decoration" size={22} />
            </article>
          ))}
        </div>
      </section>

      {/* OUR ACTIVITIES */}
      <section className="home-activities">
        <div className="activities-content">
          <span className="section-eyebrow">FROM IDEAS TO ACTION</span>
          <h2>
            Making sustainability
            <span> a part of everyday life.</span>
          </h2>
          <p>
            From environmental awareness campaigns to hands-on
            activities and community engagement, we believe
            meaningful change begins with participation.
          </p>

          <Link to="/events" className="hero-primary-btn">
            Explore Our Events <ArrowRight size={18} />
          </Link>
        </div>

        <div className="activities-image">
          <img
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1000&q=85"
            alt="Green plants growing in a garden"
          />
        </div>
      </section>

      {/* JOIN US */}
      <section className="home-join">
        <div className="join-icon">
          <Users size={30} />
        </div>

        <span className="section-eyebrow">BE A PART OF THE CHANGE</span>
        <h2>Let's make the planet a little greener.</h2>
        <p>
          Every idea matters. Every action counts. Join
          GreenSphere and contribute to a sustainable tomorrow.
        </p>

        <Link to="/get-involved" className="join-final-btn">
          Get Involved <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}

export default Home;
