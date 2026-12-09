import { lazy, Suspense, useLayoutEffect } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { DealerHomepage, directions } from '../home/Homepages';
import { Icon } from '../Icons';

const motionStudies = [
  {
    id: 'land-water',
    name: 'Dust / Wake',
    Page: lazy(() => import('./LandWaterHero').then((m) => ({ default: m.LandWaterHero }))),
  },
  {
    id: 'survey-sheet',
    name: 'Fullscreen paper map',
    Page: lazy(() => import('./SonoranSheetStudy').then((m) => ({ default: m.SonoranSheetStudy }))),
  },
  {
    id: 'survey-sheet-surface',
    name: 'Map on a surface',
    Page: lazy(() => import('./RestingSheetStudy').then((m) => ({ default: m.RestingSheetStudy }))),
  },
  {
    id: 'copper-relief',
    name: 'Copper relief',
    Page: lazy(() => import('./CopperRelief').then((m) => ({ default: m.CopperRelief }))),
  },
  {
    id: 'can-am-film',
    name: 'Can-Am film',
    Page: lazy(() => import('./CanAmFilmHero').then((m) => ({ default: m.CanAmFilmHero }))),
  },
] as const;

const studies = [...directions, ...motionStudies];

export default function StudyRoute() {
  const { study } = useParams();
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const preview =
    search.has('preview') || new URLSearchParams(window.location.search).has('preview');
  const active = studies.find(({ id }) => id === study);

  useLayoutEffect(() => {
    if (active) {
      document.title = `${active.name} · Revvable design study`;
      window.scrollTo(0, 0);
    }
  }, [active]);

  if (!active) return <Navigate to="/experiments" replace />;
  return (
    <>
      {!preview && (
        <nav className="concept-switch" aria-label="Study navigation">
          <Link className="concept-switch__back" to="/experiments">
            <Icon name="arrow" size={17} /> Component library
          </Link>
          <label className="ml-auto flex items-center gap-2" htmlFor="study-select">
            Study
            <select
              className="select select-sm w-auto"
              id="study-select"
              value={active.id}
              onChange={(event) => navigate(`/studies/${event.currentTarget.value}`)}
            >
              {studies.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </nav>
      )}
      <Suspense fallback={<p role="status">Loading {active.name}…</p>}>
        {'Page' in active ? (
          <active.Page />
        ) : (
          <DealerHomepage key={active.id} direction={active.id} />
        )}
      </Suspense>
    </>
  );
}
