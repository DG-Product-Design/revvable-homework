import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, within } from 'storybook/test';
import { RideJournalHero } from './RideJournal';
import { chandler } from './dealers';

const meta = {
  title: 'Home/Ride journal',
  component: RideJournalHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof RideJournalHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Chandler: Story = {
  play: async ({ canvasElement, args }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Explore side-by-sides' }))
      .toHaveAttribute('href', (args.dealer ?? chandler).inventory.sideBySides);
  },
};
