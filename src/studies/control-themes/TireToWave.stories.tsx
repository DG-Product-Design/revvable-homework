import type { Meta, StoryObj } from '@storybook/react-vite';
import { useLayoutEffect, useRef, useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { TireToWave, type TireToWaveProps } from './TireToWave';
import './tire-to-wave-story.css';

type PreviewArgs = TireToWaveProps & { fullscreen: boolean };

function LoaderPreview({
  fullscreen,
  setFullscreen,
}: {
  fullscreen: boolean;
  setFullscreen: (next: boolean) => void;
}) {
  const stage = useRef<HTMLDialogElement>(null);
  const sizeButton = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  // Promote the same stage to the top layer so the loop keeps its place.
  useLayoutEffect(() => {
    const dialog = stage.current;
    if (!dialog || fullscreen === dialog.matches(':modal')) return;
    dialog.close();
    if (fullscreen) dialog.showModal();
    else {
      dialog.show();
      sizeButton.current?.focus({ preventScroll: true });
    }
  }, [fullscreen]);

  return (
    <main className="tw-study">
      <h1>Tire to wave</h1>
      <dialog
        ref={stage}
        open
        className="tw-stage"
        aria-label="Tire-to-wave loader preview"
        onCancel={(event) => {
          event.preventDefault();
          setFullscreen(false);
        }}
      >
        <button
          ref={sizeButton}
          type="button"
          className="tw-size"
          onClick={() => setFullscreen(!fullscreen)}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path
              d={
                fullscreen
                  ? 'M3 7h4V3m6 0v4h4M3 13h4v4m6 0v-4h4'
                  : 'M3 7V3h4m6 0h4v4M3 13v4h4m6 0h4v-4'
              }
            />
          </svg>
          {fullscreen ? 'Exit fullscreen' : 'Fullscreen overlay'}
        </button>
        <TireToWave className="tw-art" paused={paused} />
        <button type="button" className="tw-playback" onClick={() => setPaused((value) => !value)}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d={paused ? 'm6.5 4.5 8 5.5-8 5.5z' : 'M7 4.5v11m6-11v11'} />
          </svg>
          {paused ? 'Resume' : 'Pause'}
        </button>
      </dialog>
    </main>
  );
}

const meta = {
  title: 'Studies/Tire to wave',
  component: TireToWave,
  args: { fullscreen: false },
  argTypes: { fullscreen: { name: 'Fullscreen overlay', control: 'boolean' } },
  parameters: { layout: 'fullscreen', controls: { include: ['fullscreen'] } },
  render: function Preview({ fullscreen }: PreviewArgs) {
    const [, updateArgs] = useArgs<PreviewArgs>();
    return (
      <LoaderPreview
        fullscreen={fullscreen}
        setFullscreen={(next) => updateArgs({ fullscreen: next })}
      />
    );
  },
} satisfies Meta<PreviewArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Loop: Story = {};
export const FullscreenOverlay: Story = { args: { fullscreen: true } };
