import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { cn } from '../lib/cn';
import { InventoryLink } from './Shared';
import { TerrainMap } from './TerrainMap';
import type { TerrainMapProps } from './TerrainMap';
import { chandler } from './dealers';

interface MapFrameProps extends TerrainMapProps {
  width: number;
  height: number;
}

function MapFrame({ width, height, className, children }: MapFrameProps) {
  return <div className="mx-auto max-w-full" style={{ width, height }}>
    <TerrainMap className={cn('h-full w-full', className)}>{children}</TerrainMap>
  </div>;
}

const meta = {
  title: 'Shared/Terrain map',
  component: TerrainMap,
  parameters: { layout: 'padded' },
  args: { width: 1080, height: 480, className: 'rounded-box' },
  argTypes: {
    width: { name: 'Container width (px)', control: { type: 'range', min: 240, max: 1600, step: 20 } },
    height: { name: 'Container height (px)', control: { type: 'range', min: 160, max: 1000, step: 20 } },
    className: { control: 'text' },
    children: { control: false },
  },
  render: MapFrame,
} satisfies Meta<MapFrameProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Study: Story = {
  args: {
    className: 'flex flex-col items-start justify-center gap-5 rounded-box px-[clamp(1.25rem,5vw,5rem)]',
  },
  render: ({ width, height, className }) => (
    <MapFrame width={width} height={height} className={className}>
      <h1 className="max-w-full font-display text-[clamp(2.25rem,6vw,5rem)] leading-none font-bold tracking-tight text-base-content">RideNow Chandler</h1>
      <InventoryLink href={chandler.inventory.sideBySides}>Shop side-by-sides</InventoryLink>
    </MapFrame>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: 'Shop side-by-sides' });
    await expect(link).toHaveAttribute('href', chandler.inventory.sideBySides);
    link.focus();
    await expect(link).toHaveFocus();
    const bounds = link.getBoundingClientRect();
    const target = canvasElement.ownerDocument.elementFromPoint(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    await expect(link.contains(target)).toBe(true);
    link.blur();
  },
};

export const Wide: Story = { args: { width: 1440, height: 300 } };
export const Tall: Story = { args: { width: 360, height: 720 } };
