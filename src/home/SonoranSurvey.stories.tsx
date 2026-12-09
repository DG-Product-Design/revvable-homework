import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SonoranSurveyHero } from './SonoranSurvey';
import { chandler } from './dealers';

const meta = {
  title: 'Home/Sonoran Survey',
  component: SonoranSurveyHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SonoranSurveyHero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Chandler: Story = {};
