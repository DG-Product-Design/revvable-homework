import type { Meta, StoryObj } from '@storybook/react-vite';
import DarkExperience from './DarkExperience';

const meta = {
  title: 'Homepage concepts/In motion',
  component: DarkExperience,
  parameters: { layout: 'fullscreen' },
  argTypes: { variant: { options: ['copper', 'can-am'], control: 'inline-radio' } },
} satisfies Meta<typeof DarkExperience>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CopperRelief: Story = { args: { variant: 'copper' } };
export const CanAmFilm: Story = { name: 'Can-Am film', args: { variant: 'can-am' } };
