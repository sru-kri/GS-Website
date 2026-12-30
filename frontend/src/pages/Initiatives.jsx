
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  Recycle,
  TreePine,
  Sun,
  Droplets,
  Lightbulb,
  ArrowRight
} from 'lucide-react';

function Initiatives() {
  const initiatives = [
    {
      icon: <TreePine size={30} />,
      title: 'Biodiversity Conservation',
      description:
        'Encouraging the protection of plants, trees and biodiversity while promoting respect for nature.',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80'
    },
    {
      icon: <Recycle size={30} />,
      title: 'Waste Management',
      description:
        'Promoting responsible waste disposal, recycling and practices that help reduce environmental pollution.',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80'
    },
    {
      icon: <Sun size={30} />,
      title: 'Climate Awareness',
      description:
        'Spreading awareness about climate change and the importance of sustainable everyday choices.',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80'
    },
    {
      icon: <Droplets size={30} />,
      title: 'Resource Conservation',
      description:
        'Highlighting the importance of conserving water, energy and other natural resources.',
      image: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=900&q=80'
    },
    {
      icon: <Lightbulb size={30} />,
      title: 'Green Technology',
      description:
        'Exploring innovative ideas and technologies that can contribute to a more sustainable future.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80'
    },
    {
      icon: <Sprout size={30} />,
      title: 'Community Participation',
      description:
        'Encouraging students and communities to participate in environmental initiatives and collective action.',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80'
    }
  ];

  return (
    <main className="initiatives-page">
      <section className="initiatives-hero">
        <div className="initiatives-hero-content">
          <span className="section-tag">OUR COMMITMENT TO THE PLANET</span>
          <h1>Initiatives for a Greener Tomorrow</h1>
          <p>
            Exploring ideas, encouraging action and creating awareness
            for a more sustainable world.
          </p>
          <Link to="/get-involved" className="primary-button">
            Take Part <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="initiatives-intro">
        <span className="section-tag">TURNING AWARENESS INTO ACTION</span>
        <h2>Where Our Efforts Begin</h2>
        <p>
          Sustainability is built through consistent efforts and collective
          responsibility. GreenSphere focuses on environmental awareness,
          conservation and encouraging practical changes in everyday life.
        </p>
      </section>

      <section className="initiatives-list-section">
        <div className="initiatives-heading">
          <span className="section-tag">OUR FOCUS AREAS</span>
          <h2>Areas We Care About</h2>
          <p>
            Explore the environmental themes that guide our activities
            and awareness efforts.
          </p>
        </div>

        <div className="initiatives-grid">
          {initiatives.map((item, index) => (
            <article className="initiative-card" key={item.title}>
              <div className="initiative-image">
                <img src={item.image} alt={item.title} />
                <span className="initiative-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="initiative-card-content">
                <div className="initiative-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="initiatives-bottom">
        <span className="section-tag">BE PART OF THE CHANGE</span>
        <h2>Every Action Counts</h2>
        <p>
          A sustainable future begins when individuals come together
          with a shared commitment to the environment.
        </p>
        <Link to="/get-involved" className="primary-button">
          Get Involved <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Initiatives;
