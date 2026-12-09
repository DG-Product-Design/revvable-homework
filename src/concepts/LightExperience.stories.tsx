import type { Meta, StoryObj } from '@storybook/react-vite';
import LightExperience from './LightExperience';

const meta = {
  title: 'Homepage concepts/Sonoran Survey',
  component: LightExperience,
  parameters: { layout: 'fullscreen' },
  argTypes: { variant: { options: ['fullscreen', 'surface'], control: 'inline-radio' } },
} satisfies Meta<typeof LightExperience>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FullscreenPaperMap: Story = { args: { variant: 'fullscreen' } };
export const MapOnASurface: Story = { name: 'Map on a surface', args: { variant: 'surface' } };
