import LightExperience from './LightExperience';

export default {
  title: 'Homepage concepts/Sonoran Survey',
  component: LightExperience,
  parameters: { layout: 'fullscreen' },
  argTypes: { variant: { options: ['fullscreen', 'surface'], control: 'inline-radio' } },
};

export const FullscreenPaperMap = { args: { variant: 'fullscreen' } };
export const MapOnASurface = { name: 'Map on a surface', args: { variant: 'surface' } };
