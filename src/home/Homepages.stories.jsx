import { DealerHomepage, directions } from './Homepages';

export default {
  title: 'Homepages/Complete pages',
  component: DealerHomepage,
  parameters: { layout: 'fullscreen' },
  argTypes: { direction: { options: directions.map(({id}) => id), control: 'select' }, dealer: { control: false } },
};

export const RideJournal = { args: { direction: 'ride-journal' } };
export const TheGearCounter = { args: { direction: 'gear-counter' } };
export const TerrainDial = { args: { direction: 'terrain-dial' } };
export const SonoranSurvey = { args: { direction: 'sonoran-survey' } };
