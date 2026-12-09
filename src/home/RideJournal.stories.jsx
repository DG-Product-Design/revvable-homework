import { expect, fn, within } from 'storybook/test';
import { RideJournalHero } from './RideJournal';
import { chandler } from './dealers';

export default {
  title: 'Home/Ride journal',
  component: RideJournalHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
};

export const Chandler = {
  play: async ({ canvasElement, args }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Explore side-by-sides' }))
      .toHaveAttribute('href', args.dealer.inventory.sideBySides);
  },
};
