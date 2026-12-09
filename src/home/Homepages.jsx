import React from 'react';
import { HomeShell } from './Shared';
import { RideJournalHero } from './RideJournal';
import { GearCounterHero } from './GearCounter';
import { TerrainHero } from './Terrain';
import { SonoranSurveyHero } from './SonoranSurvey';

export const directions = [
  {
    id: 'ride-journal',
    name: 'Ride journal',
    description: 'Start on a desert trail with two riders. A field note turns the scene into a question about fit.',
    Hero: RideJournalHero,
  },
  {
    id: 'gear-counter',
    name: 'The gear counter',
    description: 'Start with the rider’s own words. The Chandler team is one question away, even before a shopper picks a model.',
    Hero: GearCounterHero,
  },
  {
    id: 'terrain-dial',
    name: 'Terrain dial',
    description: 'Start with a landscape. Trail, street, and water each lead to a different inventory and a question for Chandler.',
    Hero: TerrainHero,
  },
  {
    id: 'sonoran-survey',
    name: 'Sonoran Survey',
    description: 'Explore side-by-sides against a backdrop of pale desert contours.',
    Hero: SonoranSurveyHero,
  },
];

export function DealerHomepage({ direction = 'ride-journal', dealer }) {
  const { Hero } = directions.find(({ id }) => id === direction) ?? directions[0];
  return <HomeShell dealer={dealer}>{props => <Hero {...props}/>}</HomeShell>;
}
