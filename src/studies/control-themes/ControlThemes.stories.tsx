import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ControlPair, type ControlTheme } from './ControlPair';
import { TireToWave } from './TireToWave';

const themes: [ControlTheme, string][] = [
  ['atlas', 'Trail Atlas'],
  ['gate', 'Starting Gate'],
  ['instrument', 'Instrument Panel'],
];

function ControlThemes() {
  const [email, setEmail] = useState('');
  const [run, setRun] = useState(0);
  const replay = () => setRun((value) => value + 1);
  return (
    <main className="ct-study">
      <div className="ct-sheet">
        <header className="ct-header">
          <div>
            <h1>Controls in motion</h1>
            <p>Type once to compare the themes. Each button runs a local preview.</p>
          </div>
          <section className="ct-loader" aria-label="Tire-to-wave loader preview">
            <TireToWave key={run} />
            <div>
              <h2>Tire to wave</h2>
              <button
                type="button"
                className="ct-replay"
                onClick={replay}
                aria-label="Replay tire-to-wave loader"
              >
                Replay <span aria-hidden="true">↻</span>
              </button>
            </div>
          </section>
        </header>
        <div className="ct-specimens">
          {themes.map(([theme, name]) => (
            <ControlPair
              key={theme}
              theme={theme}
              name={name}
              email={email}
              onEmail={setEmail}
              replay={replay}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

const meta = {
  title: 'Studies/Controls in motion',
  component: ControlThemes,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ControlThemes>;

export default meta;
// Keep the original story ID for existing preview links.
export const AllFive: StoryObj<typeof meta> = { name: 'Compare themes' };
