import { lazy, Suspense, useLayoutEffect, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Navigate, Route, Routes, useParams } from 'react-router-dom';
import ConceptIndex from './concepts/ConceptIndex';
import { concepts, type HomepageConcept } from './concepts/directions';
import { Icon } from './Icons';
import './concepts/concept-index.css';

const DarkExperience = lazy(() => import('./concepts/DarkExperience'));
const LightExperience = lazy(() => import('./concepts/LightExperience'));
const StudyRoute = lazy(() => import('./studies/StudyRoute'));

interface ExperienceProps<Variant extends string> {
  concept: HomepageConcept<Variant>;
  Hero: ComponentType<{ variant: Variant }>;
}

function Experience<Variant extends string>({ concept, Hero }: ExperienceProps<Variant>) {
  const direction = concept.id;
  const { variant } = useParams();
  const current = concept.variants.find(({ id }) => id === variant);

  useLayoutEffect(() => {
    if (current) {
      document.title = `${current.label} · ${concept.name} · Revvable`;
      window.scrollTo(0, 0);
    }
  }, [current, concept]);

  if (!current) return <Navigate to={`/${direction}/${concept.variants[0].id}`} replace />;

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
        <Hero key={current.id} variant={current.id} />
      </Suspense>
    </div>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
createRoot(root).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<ConceptIndex />} />
      <Route path="/experiments" element={<ConceptIndex showExperiments />} />
      <Route
        path="/dark/:variant?"
        element={<Experience concept={concepts.dark} Hero={DarkExperience} />}
      />
      <Route
        path="/light/:variant?"
        element={<Experience concept={concepts.light} Hero={LightExperience} />}
      />
      <Route
        path="/studies/:study"
        element={
          <Suspense fallback={<p role="status">Loading study…</p>}>
            <StudyRoute />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </HashRouter>,
);
