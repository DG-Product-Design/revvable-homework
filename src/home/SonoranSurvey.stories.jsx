import { fn } from 'storybook/test';
import { SonoranSurveyHero } from './SonoranSurvey';
import { chandler } from './dealers';

export default {
  title: 'Home/Sonoran Survey',
  component: SonoranSurveyHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
};

export const Chandler = {};
