import React, { lazy, Suspense, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useParams } from 'react-router-dom';
import ConceptIndex from './ConceptIndex';
import { concepts } from './directions';
import { Icon } from '../Icons';
import './concept-index.css';

const DarkExperience = lazy(() => import('./DarkExperience'));
const LightExperience = lazy(() => import('./LightExperience'));

function Experience({ direction }) {
  const { variant } = useParams();
  const concept = concepts[direction];
  const current = concept.variants.find(({ id }) => id === variant);

  useLayoutEffect(() => {
    if (current) {
      document.title = `${current.label} · ${concept.name} · Revvable`;
      window.scrollTo(0, 0);
    }
  }, [current, concept]);

  if (!current) return <Navigate to={`/${direction}/${concept.variants[0].id}`} replace />;

  const Hero = direction === 'dark' ? DarkExperience : LightExperience;
  return (
    <div className={`concept-view concept-view--${direction}`}>
      <nav className="concept-switch" aria-label={`${concept.label} preview`}>
        <Link className="concept-switch__back" to="/">
          <Icon name="arrow" size={17} /> All concepts
        </Link>
        <span className="concept-switch__name">{concept.label}</span>
        <div className="concept-switch__variants">
          {concept.variants.map(({ id, label }) => (
            <NavLink to={`/${direction}/${id}`} key={id}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
      <Suspense
        fallback={
          <div className="concept-loading" role="status">
            Loading {concept.name}…
          </div>
        }
      >
        <Hero key={variant} variant={variant} />
      </Suspense>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<ConceptIndex />} />
      <Route path="/experiments" element={<ConceptIndex showExperiments />} />
      <Route path="/dark/:variant?" element={<Experience direction="dark" />} />
      <Route path="/light/:variant?" element={<Experience direction="light" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </HashRouter>,
);
