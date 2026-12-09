import { lazy, Suspense, useLayoutEffect, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, NavLink, Navigate, Route, Routes, useParams } from 'react-router-dom';
import ConceptIndex from './concepts/ConceptIndex';
import { concepts, type HomepageConcept } from './concepts/directions';
import { PreviewNavigation } from './concepts/PreviewNavigation';
import { cn } from './lib/cn';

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
    <>
      <PreviewNavigation label={`${concept.label} preview`} backTo="/" backLabel="All concepts">
        <span className="ml-auto text-[#555d52] [@media(width<=46rem)]:hidden">
          {concept.label}
        </span>
        <div className="flex items-center gap-[0.35rem] [@media(width<=46rem)]:ml-auto [@media(width<=32rem)]:gap-0">
          {concept.variants.map(({ id, label }) => (
            <NavLink
              to={`/${direction}/${id}`}
              key={id}
              className="inline-flex min-h-11 items-center px-[0.6rem] aria-[current=page]:font-bold aria-[current=page]:underline aria-[current=page]:decoration-[0.15em] aria-[current=page]:underline-offset-[0.35em] [@media(width<=32rem)]:px-[0.32rem]"
            >
              {label}
            </NavLink>
          ))}
        </div>
      </PreviewNavigation>
      <Suspense
        fallback={
          <div
            className={cn(
              'grid min-h-[70vh] place-items-center',
              direction === 'dark' && 'bg-[#141714] text-[#f8f7e9]',
            )}
            role="status"
          >
            Loading {concept.name}…
          </div>
        }
      >
        <Hero key={current.id} variant={current.id} />
      </Suspense>
    </>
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
