import React from 'react';
import { createRoot } from 'react-dom/client';
import { DealerHomepage, directions } from './Homepages';

const demoUrl = id => `./${id}.html`;

function DirectionSwitcher({ direction }) {
  return (
    <nav aria-label="Homepage demos" className="navbar min-h-0 justify-between gap-3 bg-neutral px-[clamp(12px,4vw,64px)] py-1 text-[0.8rem] text-neutral-content">
      <span>Revvable / Homepage studies</span>
      <label htmlFor="direction-select" className="inline-flex items-center gap-2.5">
        View
        <select className="select select-sm w-auto rounded-sm border-neutral-content/50 bg-neutral text-neutral-content"
          value={direction} onChange={event => window.location.assign(demoUrl(event.target.value))} id="direction-select">
          {directions.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
        </select>
      </label>
    </nav>
  );
}

const direction = document.body.dataset.direction || 'sonoran-survey';
const preview = new URLSearchParams(window.location.search).has('preview');
createRoot(document.getElementById('root')).render(<>
  {!preview && <DirectionSwitcher direction={direction}/>}
  <DealerHomepage direction={direction}/>
</>);
