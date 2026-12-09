import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../Icons';
import copper from '../../design-studies/copper-relief.webp';
import terrain from '../../assets/studies/survey-sheet-field.webp';
import maverick from '../../assets/home/sonoran-maverick-768.webp';
import { concepts, type HomepageConcept } from './directions';
import ExperimentLibrary from './ExperimentLibrary';

function DirectionCover({ concept }: { concept: HomepageConcept }) {
  const { id } = concept;
  const dark = id === 'dark';
  const first = concept.variants[0];
  return (
    <article className="direction-cover">
      <Link
        className={`direction-cover__print direction-cover__print--${id}`}
        to={`/${id}/${first.id}`}
        aria-label={`Open ${concept.label.toLowerCase()}: ${concept.name}`}
      >
        <img className="direction-cover__background" src={dark ? copper : terrain} alt="" />
        {!dark && (
          <img
            className="direction-cover__vehicle"
            src={maverick}
            width="768"
            height="401"
            alt=""
          />
        )}
        <div className="direction-cover__top">
          <span>{concept.label}</span>
          <span className="direction-cover__arrow" aria-hidden="true">
            <Icon name="arrow" size={23} />
          </span>
        </div>
        <h2>{concept.name}</h2>
      </Link>
      <p className="direction-cover__description">{concept.description}</p>
      <div
        className="direction-cover__links"
        aria-label={`${concept.name} hero options`}
        role="group"
      >
        {concept.variants.map(({ id: variant, label }) => (
          <Link to={`/${id}/${variant}`} key={variant}>
            {label}
            <Icon name="chevron" size={15} />
          </Link>
        ))}
      </div>
    </article>
  );
}

export default function ConceptIndex({ showExperiments = false }: { showExperiments?: boolean }) {
  useLayoutEffect(() => {
    document.title = showExperiments
      ? 'Component library · Revvable'
      : 'Homepage directions · Revvable';
    if (showExperiments) {
      const target = document.getElementById('experiments');
      target?.scrollIntoView();
      target?.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [showExperiments]);

  return (
    <div className="concept-index">
      <header className="concept-index__mast">
        <Link to="/" className="study-wordmark" aria-label="Revvable design study home">
          Revvable<span>Design study</span>
        </Link>
        <nav aria-label="Study index">
          <Link to="/" aria-current={!showExperiments ? 'page' : undefined}>
            Concepts
          </Link>
          <Link to="/experiments" aria-current={showExperiments ? 'page' : undefined}>
            Component library
          </Link>
        </nav>
      </header>
      <main>
        <section
          id="directions"
          className="concept-index__directions"
          aria-labelledby="direction-title"
        >
          <div className="concept-index__intro">
            <h1 id="direction-title">Homepage directions</h1>
            <p>
              Two ways into RideNow Chandler. Explore the opening of each homepage, then try the
              components that could shape the rest of the experience.
            </p>
          </div>
          <div className="concept-index__pair">
            {Object.values(concepts).map((concept) => (
              <DirectionCover key={concept.id} concept={concept} />
            ))}
          </div>
        </section>
        <ExperimentLibrary />
      </main>
    </div>
  );
}
