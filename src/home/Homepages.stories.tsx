import type { Meta, StoryObj } from '@storybook/react-vite';
import { DealerHomepage, directions } from './Homepages';

const meta = {
  title: 'Homepages/Complete pages',
  component: DealerHomepage,
  parameters: { layout: 'fullscreen' },
  argTypes: { direction: { options: directions.map(({id}) => id), control: 'select' }, dealer: { control: false } },
} satisfies Meta<typeof DealerHomepage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const RideJournal: Story = { args: { direction: 'ride-journal' } };
export const TheGearCounter: Story = { args: { direction: 'gear-counter' } };
export const TerrainDial: Story = { args: { direction: 'terrain-dial' } };
export const SonoranSurvey: Story = { args: { direction: 'sonoran-survey' } };
