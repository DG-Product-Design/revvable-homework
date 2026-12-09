import type { Meta, StoryObj } from '@storybook/react-vite';
import { useLayoutEffect, useRef, useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { TireToWave, type TireToWaveProps } from './TireToWave';

const stageButton =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-[0.55rem] rounded-full bg-transparent px-[0.85rem] py-[0.45rem] font-sans text-sm leading-[1.2] font-medium text-inherit hover:bg-[#264842] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ffd66e]';
const controlIcon =
  'size-4.25 fill-none stroke-current stroke-1.6 [stroke-linecap:round] [stroke-linejoin:round]';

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
    <main className="min-h-svh bg-[#f4f2e9] p-[clamp(1rem,4vw,4rem)] font-sans text-[#183732]">
      <h1 className="mx-auto mb-[clamp(1.25rem,3vw,2.75rem)] max-w-320 text-[clamp(2.5rem,6vw,6rem)] leading-[0.99] font-semibold tracking-[-0.065em]">
        Tire to wave
      </h1>
      <dialog
        ref={stage}
        open
        className="group/stage relative mx-auto h-[clamp(20rem,59svh,39rem)] max-h-none w-full max-w-320 place-items-center border-0 bg-[#183732] p-0 text-[#e0f0e9] open:grid backdrop:bg-[#183732] [&:modal]:fixed [&:modal]:inset-0 [&:modal]:m-0 [&:modal]:h-full [&:modal]:max-w-none"
        aria-label="Tire-to-wave loader preview"
        onCancel={(event) => {
          event.preventDefault();
          setFullscreen(false);
        }}
      >
        <button
          ref={sizeButton}
          type="button"
          className={`${stageButton} absolute top-[clamp(.5rem,2vw,1.75rem)] right-[clamp(.5rem,2vw,1.75rem)]`}
          onClick={() => setFullscreen(!fullscreen)}
        >
          <svg className={controlIcon} viewBox="0 0 20 20" aria-hidden="true">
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
        <TireToWave
          className="block h-auto w-[min(72%,23rem)] group-[:modal]/stage:w-[min(80%,34rem,112svh)]"
          paused={paused}
        />
        <button
          type="button"
          className={`${stageButton} absolute bottom-[clamp(.75rem,2vw,1.75rem)] border border-[#65857b] motion-reduce:hidden`}
          onClick={() => setPaused((value) => !value)}
        >
          <svg className={controlIcon} viewBox="0 0 20 20" aria-hidden="true">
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
