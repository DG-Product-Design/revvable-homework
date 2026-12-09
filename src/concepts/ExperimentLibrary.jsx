import React, { lazy, Suspense, useId, useRef, useState } from 'react';
import { TerrainSelector } from '../home/Terrain';
import { TerrainMap } from '../home/TerrainMap';
import './experiment-library.css';

const LandWaterPreview = lazy(() => import('../studies/LandWaterHero').then(({ LandWaterHero }) => ({ default: LandWaterHero })));
const ThemeForm = lazy(() => import('../studies/control-themes/ControlPair').then(({ ControlPair }) => ({ default: ControlPair })));

const compareThemes = '?path=/story/studies-controls-in-motion--all-five';
const controlsStory = import.meta.env.DEV
  ? `${window.location.protocol}//${window.location.hostname}:6006/${compareThemes}`
  : `./storybook/${compareThemes}`;

const experiments = [
  {
    id: 'terrain-dial',
    name: 'Terrain dial',
    instruction: 'Choose a riding surface to turn the dial between desert trails, city streets and open water.',
    link: './terrain-dial.html',
    linkText: 'Open terrain homepage',
  },
  {
    id: 'high-desert',
    name: 'High desert',
    instruction: 'Move the pointer across the ridgelines to see the contours lift around it.',
    link: './sonoran-survey.html',
    linkText: 'Open Sonoran Survey',
  },
  {
    id: 'dust-wake',
    name: 'Dust / Wake',
    instruction: 'Drag the divider across the same bend in the trail and the water. Use the arrow keys for a finer adjustment.',
    link: './land-water.html',
    linkText: 'Open Dust / Wake',
  },
  {
    id: 'atlas', name: 'Trail Atlas',
    instruction: 'Focus the email field to draw its trail line. Try the button with a sample email to see the local preview.',
    link: controlsStory, linkText: 'Compare control themes',
  },
  {
    id: 'gate', name: 'Starting Gate',
    instruction: 'Press and hold the yellow button to feel its travel into the offset shadow. Release it to run the local preview.',
    link: controlsStory, linkText: 'Compare control themes',
  },
  {
    id: 'instrument', name: 'Instrument Panel',
    instruction: 'Focus the field to light up its amber marker. Run the local preview to see the dial around the arrow.',
    link: controlsStory, linkText: 'Compare control themes',
  },
];

function DialPreview() {
  const [terrain, setTerrain] = useState('trail');
  return (
    <div className="experiment-dial">
      <TerrainSelector value={terrain} onChange={setTerrain} />
    </div>
  );
}

function DesertPreview() {
  return (
    <TerrainMap className="experiment-desert">
      <span className="experiment-desert__title">High<br /><i>desert.</i></span>
    </TerrainMap>
  );
}

function Preview({ experiment }) {
  const [email, setEmail] = useState('');
  switch (experiment.id) {
    case 'terrain-dial': return <DialPreview />;
    case 'high-desert': return <DesertPreview />;
    case 'dust-wake': return <div className="experiment-split"><LandWaterPreview /></div>;
    default: return (
      <div className="experiment-form">
        <ThemeForm theme={experiment.id} name={experiment.name} email={email} onEmail={setEmail} />
      </div>
    );
  }
}

export default function ExperimentLibrary() {
  const [active, setActive] = useState(0);
  const prefix = useId();
  const tabs = useRef([]);
  const experiment = experiments[active];

  function navigate(event, index) {
    const last = experiments.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next].focus();
  }

  return (
    <section id="experiments" className="experiment-library" tabIndex={-1} aria-labelledby={`${prefix}-title`}>
      <h2 id={`${prefix}-title`}>Component experiments</h2>
      <div className="experiment-tabs" role="tablist" aria-label="Choose an experiment">
        {experiments.map(({ id, name }, index) => (
          <button
            key={id}
            id={`${prefix}-tab-${id}`}
            ref={node => { tabs.current[index] = node; }}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`${prefix}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => navigate(event, index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        className="experiment-panel"
        id={`${prefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${prefix}-tab-${experiment.id}`}
        tabIndex={0}
      >
        <div className="experiment-notes">
          <p>{experiment.instruction}</p>
          <a href={experiment.link}>{experiment.linkText} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="experiment-stage">
          <Suspense fallback={<p role="status" className="experiment-loading">Loading preview…</p>}>
            <Preview key={experiment.id} experiment={experiment} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
