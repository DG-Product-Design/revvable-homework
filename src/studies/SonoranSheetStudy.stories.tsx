import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId } from 'react';
import { useArgs } from 'storybook/preview-api';
import field from '../../assets/studies/survey-sheet-field.webp';
import { SonoranSheetStudy, type SonoranSheetProps } from './SonoranSheetStudy';
import { RestingSheetStudy } from './RestingSheetStudy';
import { SurveySheet } from './SurveySheet';
import {
  fullscreenRippleDefaults,
  resolveRippleSetting,
  rippleRanges,
  type RippleRange,
  type RippleSetting,
} from './rippleSettings';

interface RippleControl {
  name: string;
  description: string;
  control: RippleRange & { type: 'range' };
}

const rippleControls: Record<RippleSetting, RippleControl> = {
  rippleEllipticity: {
    name: 'Ellipticity',
    description: 'Move from a circle at 0% to a long oval at 100%.',
    control: { type: 'range', ...rippleRanges.rippleEllipticity },
  },
  rippleTravel: {
    name: 'Travel distance',
    description: 'Set how far the wave travels after a flick. At 0% the paper lifts in place.',
    control: { type: 'range', ...rippleRanges.rippleTravel },
  },
  rippleLiftHeight: {
    name: 'Lift height',
    description: 'Raise the paper and deepen the shading along the crest. At 0% the map lies flat.',
    control: { type: 'range', ...rippleRanges.rippleLiftHeight },
  },
  rippleSize: {
    name: 'Ripple size',
    description: 'Scale the footprint of the ripple while keeping its oval proportions.',
    control: { type: 'range', ...rippleRanges.rippleSize },
  },
  rippleSettleTime: {
    name: 'Settle time',
    description: 'Seconds until a strong flick settles. A gentler flick fades sooner.',
    control: { type: 'range', ...rippleRanges.rippleSettleTime },
  },
  rippleFlickSensitivity: {
    name: 'Flick sensitivity',
    description:
      'Higher values launch a stronger wave with a slower gesture. At 0% only the local lift responds.',
    control: { type: 'range', ...rippleRanges.rippleFlickSensitivity },
  },
};

const controlKeys = Object.keys(rippleControls) as RippleSetting[];

interface RippleSliderProps {
  setting: RippleControl;
  value: number;
  unit: 's' | '%';
  onChange: (value: number) => void;
}

function RippleSlider({ setting, value, unit, onChange }: RippleSliderProps) {
  const id = useId();
  const readout = unit === 's' ? `${value.toFixed(2)} s` : `${value}%`;
  return (
    <label
      className="grid min-w-0 grid-cols-[1fr_auto] items-baseline gap-x-2 [@media(max-width:28rem)]:gap-x-1"
      htmlFor={id}
    >
      {setting.name}
      <span className="text-[#e1d1b9] tabular-nums" aria-hidden="true">
        {readout}
      </span>
      <input
        className="col-span-full m-0 h-6 w-full min-w-0 cursor-pointer accent-[#efb68e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb68e]"
        id={id}
        aria-label={setting.name}
        type="range"
        min={setting.control.min}
        max={setting.control.max}
        step={setting.control.step}
        value={value}
        title={setting.description}
        aria-describedby={`${id}-hint`}
        aria-valuetext={unit === 's' ? `${value} seconds` : readout}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
      <span className="sr-only" id={`${id}-hint`}>
        {setting.description}
      </span>
    </label>
  );
}

const meta = {
  title: 'Studies/Sonoran Survey Sheet',
  component: SonoranSheetStudy,
  argTypes: { fillContainer: { table: { disable: true } } },
  parameters: { layout: 'fullscreen', controls: { exclude: controlKeys } },
} satisfies Meta<typeof SonoranSheetStudy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MovingMap: Story = {
  name: 'Fullscreen map',
  args: fullscreenRippleDefaults,
  argTypes: rippleControls,
  parameters: { controls: { exclude: ['dealer'] } },
  render: function FullscreenMap() {
    const [args, updateArgs, resetArgs] = useArgs<SonoranSheetProps>();
    return (
      <div className="flex min-h-svh flex-col">
        <fieldset className="m-0 flex min-w-0 items-center gap-[clamp(.75rem,2vw,2rem)] border-0 bg-[#293029] px-[clamp(.75rem,5.2vw,6.5rem)] py-2 font-sans text-[0.8125rem] leading-[1.3] font-semibold text-[#faf9f3] scheme-dark [@media(max-width:28rem)]:gap-[0.65rem] [@media(max-width:28rem)]:text-xs [@media(max-width:28rem)]:leading-[1.3]">
          <legend className="sr-only">Ripple controls</legend>
          <div className="grid min-w-0 flex-1 grid-cols-6 items-end gap-x-[clamp(.75rem,2vw,2rem)] gap-y-2 [@media(40rem<width<=75rem)]:grid-cols-3 [@media(max-width:40rem)]:grid-cols-2">
            {controlKeys.map((key) => (
              <RippleSlider
                key={key}
                setting={rippleControls[key]}
                value={resolveRippleSetting(key, args[key] ?? fullscreenRippleDefaults[key])}
                unit={key === 'rippleSettleTime' ? 's' : '%'}
                onChange={(value) => updateArgs({ [key]: value })}
              />
            ))}
          </div>
          <button
            className="min-h-11 cursor-pointer px-2 underline underline-offset-[0.22em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efb68e] [@media(max-width:28rem)]:px-[0.1rem]"
            type="button"
            onClick={() => resetArgs(controlKeys)}
          >
            Reset
          </button>
        </fieldset>
        <SonoranSheetStudy
          fillContainer
          dealer={args.dealer}
          rippleEllipticity={args.rippleEllipticity}
          rippleTravel={args.rippleTravel}
          rippleLiftHeight={args.rippleLiftHeight}
          rippleSize={args.rippleSize}
          rippleSettleTime={args.rippleSettleTime}
          rippleFlickSensitivity={args.rippleFlickSensitivity}
        />
      </div>
    );
  },
};

export const MapOnASurface: Story = {
  name: 'Map on a surface',
  render: () => <RestingSheetStudy />,
};

export const PaperOnly: Story = {
  name: 'Paper in isolation',
  render: () => (
    <SurveySheet
      className="min-h-72 h-[78svh]"
      role="region"
      aria-label="Interactive topographic map"
      texture={field}
    />
  ),
};
