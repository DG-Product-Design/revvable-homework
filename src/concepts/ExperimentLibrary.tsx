import { lazy, Suspense, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { TerrainSelector, type TerrainId } from '../home/Terrain';
import { TerrainMap } from '../home/TerrainMap';
import type { ControlTheme } from '../studies/control-themes/ControlPair';
import { cn } from '../lib/cn';

const LandWaterPreview = lazy(() =>
  import('../studies/LandWaterHero').then(({ LandWaterHero }) => ({ default: LandWaterHero })),
);
const ThemeForm = lazy(() =>
  import('../studies/control-themes/ControlPair').then(({ ControlPair }) => ({
    default: ControlPair,
  })),
);

const compareThemes = '?path=/story/studies-controls-in-motion--all-five';
const controlsStory = import.meta.env.DEV
  ? `${window.location.protocol}//${window.location.hostname}:6006/${compareThemes}`
  : `./storybook/${compareThemes}`;

interface Experiment {
  id: 'terrain-dial' | 'high-desert' | 'dust-wake' | ControlTheme;
  name: string;
  instruction: string;
  link: string;
  linkText: string;
}

const experiments: Experiment[] = [
  {
    id: 'terrain-dial',
    name: 'Terrain dial',
    instruction:
      'Choose a riding surface to turn the dial between desert trails, city streets and open water.',
    link: '/studies/terrain-dial',
    linkText: 'Open terrain homepage',
  },
  {
    id: 'high-desert',
    name: 'High desert',
    instruction: 'Move the pointer across the ridgelines to see the contours lift around it.',
    link: '/studies/sonoran-survey',
    linkText: 'Open Sonoran Survey',
  },
  {
    id: 'dust-wake',
    name: 'Dust / Wake',
    instruction:
      'Drag the divider across the same bend in the trail and the water. Use the arrow keys for a finer adjustment.',
    link: '/studies/land-water',
    linkText: 'Open Dust / Wake',
  },
  {
    id: 'gate',
    name: 'Starting Gate',
    instruction:
      'Try the motorsport typography across the form. Press the yellow button to feel its travel, or use the secondary Cancel action.',
    link: controlsStory,
    linkText: 'Compare control themes',
  },
  {
    id: 'instrument',
    name: 'Instrument Panel',
    instruction:
      'Focus a field to light its amber marker. Compare the primary availability action with the quieter Cancel button.',
    link: controlsStory,
    linkText: 'Compare control themes',
  },
  {
    id: 'atlas',
    name: 'Trail Atlas',
    instruction:
      'Explore the serif typography across the fields. Hover over Check availability to draw its trail, or cancel to reset the form.',
    link: controlsStory,
    linkText: 'Compare control themes',
  },
];

const previewHeight =
  'min-h-[clamp(16rem,28vw,27rem)] [@media(width<=43rem)]:min-h-[clamp(12rem,48vw,16rem)]';
const previewSurface =
  'grid place-items-center bg-[#f0f1ea] p-[clamp(1.2rem,2.6vw,2.75rem)] [@media(width<=43rem)]:p-4';
const studyLink =
  'link inline-flex min-h-11 items-center gap-[0.45rem] text-sm font-semibold underline-offset-[0.24em] [@media(width<=43rem)]:row-start-3 [@media(width<=43rem)]:justify-self-start';

function DialPreview() {
  const [terrain, setTerrain] = useState<TerrainId>('trail');
  return (
    <div className={cn(previewHeight, previewSurface)}>
      <TerrainSelector value={terrain} onChange={setTerrain} className="max-w-140" />
    </div>
  );
}

function DesertPreview() {
  return (
    <TerrainMap
      className={cn(
        previewHeight,
        'flex items-center overflow-hidden px-[6.2%] py-[1.1rem] text-[#292f28]',
      )}
    >
      <span className="text-[clamp(3.5rem,7.4vw,7.5rem)] leading-[0.81] font-medium tracking-[-0.077em]">
        High
        <br />
        <i className="font-[Georgia,serif] font-normal">desert.</i>
      </span>
    </TerrainMap>
  );
}

function Preview({ experiment }: { experiment: Experiment }) {
  const [email, setEmail] = useState('');
  switch (experiment.id) {
    case 'terrain-dial':
      return <DialPreview />;
    case 'high-desert':
      return <DesertPreview />;
    case 'dust-wake':
      return <LandWaterPreview embedded />;
    default:
      return (
        <div className={cn('min-h-[clamp(16rem,28vw,27rem)]', previewSurface)}>
          <ThemeForm
            embedded
            theme={experiment.id}
            name={experiment.name}
            email={email}
            onEmail={setEmail}
          />
        </div>
      );
  }
}

function ExperimentSection({
  items,
  title,
  sectionId,
  parameter,
}: {
  items: Experiment[];
  title: string;
  sectionId: string;
  parameter: string;
}) {
  const [search, setSearch] = useSearchParams();
  const requested = search.get(parameter);
  const active = Math.max(
    0,
    items.findIndex(({ id }) => id === requested),
  );
  const prefix = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const experiment = items[active];

  function selectExperiment(index: number) {
    const next = new URLSearchParams(search);
    next.set(parameter, items[index].id);
    setSearch(next, { replace: true, preventScrollReset: true });
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = index === last ? 0 : index + 1;
        break;
      case 'ArrowLeft':
        next = index === 0 ? last : index - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectExperiment(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id={sectionId}
      className="mx-auto w-(--hub-width) scroll-mt-5 pt-[clamp(2.25rem,4.5vw,4.75rem)] pb-[clamp(3.5rem,7.5vw,8rem)] font-sans text-[#202320] focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-current"
      tabIndex={-1}
      aria-labelledby={`${prefix}-title`}
    >
      <h2
        id={`${prefix}-title`}
        className="mb-[clamp(1.25rem,3vw,2.75rem)] text-[clamp(2.25rem,5vw,5.125rem)] leading-[0.98] font-medium tracking-[-0.065em]"
      >
        {title}
      </h2>
      <div
        className={cn(
          'flex gap-[clamp(.9rem,2.6vw,2.8rem)] overflow-x-auto border-y border-[#d3d5cd] [scrollbar-color:#a0a49b_transparent] scrollbar-thin',
          '[@media(34rem<width<=43rem)]:gap-5 [@media(width<=34rem)]:grid [@media(width<=34rem)]:grid-cols-3 [@media(width<=34rem)]:gap-x-[0.4rem] [@media(width<=34rem)]:gap-y-0 [@media(width<=34rem)]:overflow-visible',
        )}
        role="tablist"
        aria-label={title}
      >
        {items.map(({ id, name }, index) => (
          <button
            key={id}
            id={`${prefix}-tab-${id}`}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            className={cn(
              'relative min-h-14 flex-none cursor-pointer px-[0.15rem] py-[0.7rem] text-[clamp(.85rem,1.2vw,1.07rem)] leading-[1.2] font-medium text-[#555c54]',
              'aria-selected:text-[#202320] aria-selected:after:absolute aria-selected:after:inset-x-0 aria-selected:after:bottom-0 aria-selected:after:h-0.75 aria-selected:after:bg-current',
              'hover:text-[#151815] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current',
              '[@media(34rem<width<=43rem)]:min-h-12 [@media(width<=34rem)]:min-h-11 [@media(width<=34rem)]:px-[0.1rem] [@media(width<=34rem)]:text-start',
            )}
            aria-selected={active === index}
            aria-controls={`${prefix}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => selectExperiment(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        className="grid grid-cols-[minmax(12rem,.38fr)_minmax(0,1fr)] gap-[clamp(1.5rem,4vw,5rem)] border-b border-[#d3d5cd] py-[clamp(1.25rem,2.7vw,3rem)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current [@media(width<=43rem)]:grid-cols-1 [@media(width<=43rem)]:gap-4"
        id={`${prefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${prefix}-tab-${experiment.id}`}
        tabIndex={0}
      >
        <div className="flex flex-col items-start justify-between gap-[1.2rem] [@media(width<=43rem)]:contents">
          <p className="max-w-[23ch] text-[clamp(1.15rem,2vw,2.1rem)] leading-[1.21] tracking-[-0.043em] [@media(width<=43rem)]:row-start-1 [@media(width<=43rem)]:max-w-[42ch] [@media(width<=43rem)]:text-[1.1rem]">
            {experiment.instruction}
          </p>
          {experiment.link === controlsStory ? (
            <a className={studyLink} href={experiment.link}>
              {experiment.linkText} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link className={studyLink} to={experiment.link}>
              {experiment.linkText} <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
        <div className="min-w-0 [@media(width<=43rem)]:row-start-2">
          <Suspense
            fallback={
              <p role="status" className={cn(previewSurface, previewHeight)}>
                Loading preview…
              </p>
            }
          >
            <Preview key={experiment.id} experiment={experiment} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export default function ExperimentLibrary() {
  return (
    <>
      <ExperimentSection
        items={experiments.slice(0, 3)}
        title="Component experiments"
        sectionId="experiments"
        parameter="study"
      />
      <ExperimentSection
        items={experiments.slice(3)}
        title="Typography & themes"
        sectionId="typography-themes"
        parameter="theme"
      />
    </>
  );
}
