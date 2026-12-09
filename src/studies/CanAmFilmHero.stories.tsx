import type { Meta, StoryObj } from '@storybook/react-vite';
import { CanAmFilmHero } from './CanAmFilmHero';

const meta = {
  title: 'Studies/Can-Am film',
  component: CanAmFilmHero,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CanAmFilmHero>;

export default meta;
export const Hero: StoryObj<typeof meta> = {};
