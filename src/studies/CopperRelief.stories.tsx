import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopperRelief } from './CopperRelief';

const meta = {
  title: 'Studies/Copper relief',
  component: CopperRelief,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CopperRelief>;

export default meta;
export const BackgroundLoop: StoryObj<typeof meta> = {};
