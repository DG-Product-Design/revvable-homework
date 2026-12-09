import DarkExperience from './DarkExperience';

export default {
  title: 'Homepage concepts/In motion',
  component: DarkExperience,
  parameters: { layout: 'fullscreen' },
  argTypes: { variant: { options: ['copper', 'can-am'], control: 'inline-radio' } },
};

export const CopperRelief = { args: { variant: 'copper' } };
export const CanAmFilm = { name: 'Can-Am film', args: { variant: 'can-am' } };
