import { expect, fn, within } from 'storybook/test';
import { GearCounterHero } from './GearCounter';
import { chandler } from './dealers';

export default {
  title: 'Home/Gear counter',
  component: GearCounterHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
};

export const Chandler = {
  play: async ({ canvasElement, args }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Browse inventory' }))
      .toHaveAttribute('href', args.dealer.inventory.all);
  },
};
