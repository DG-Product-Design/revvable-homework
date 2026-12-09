import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { GearCounterHero } from './GearCounter';
import { chandler } from './dealers';

const meta = {
  title: 'Home/Gear counter',
  component: GearCounterHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof GearCounterHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Chandler: Story = {
  play: async ({ canvasElement, args }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Browse inventory' }))
      .toHaveAttribute('href', (args.dealer ?? chandler).inventory.all);
  },
};
