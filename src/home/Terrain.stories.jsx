import React, { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { TerrainHero, TerrainSelector } from './Terrain';
import { chandler } from './dealers';

export default {
  title: 'Home/Terrain dial',
  component: TerrainHero,
  args: { dealer: chandler, onAsk: fn() },
  parameters: { layout: 'fullscreen' },
};

export const Chandler = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', { name: 'Dial in your weekend.' });
    const underlinedWord = within(heading).getByText('weekend.');
    await expect(getComputedStyle(underlinedWord).fontSize).toBe(getComputedStyle(heading).fontSize);
    await expect(canvas.getByRole('radio', { name: 'Trail' })).toBeChecked();
    await expect(canvas.getByRole('link', { name: /explore trail vehicles/i })).toHaveAttribute('href', chandler.inventory.trail);
  },
};

export const SwitchTerrain = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trail = canvas.getByRole('radio', { name: 'Trail' });
    trail.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('radio', { name: 'Street' })).toBeChecked();
    await expect(canvas.getByRole('link', { name: /explore motorcycles/i })).toHaveAttribute('href', chandler.inventory.street);
    await userEvent.click(canvas.getByText('Water', { selector: 'span' }));
    await expect(canvas.getByRole('radio', { name: 'Water' })).toBeChecked();
    await expect(canvas.getByRole('link', { name: /explore watercraft/i })).toHaveAttribute('href', chandler.inventory.water);
    await userEvent.click(canvas.getByRole('button', { name: /ask chandler about getting on the water/i }));
    await expect(args.onAsk).toHaveBeenCalledWith('Which personal watercraft on your lot have a passenger seat?');
  },
};

function SelectorExample({ initial }) {
  const [terrain, setTerrain] = useState(initial);
  return <TerrainSelector value={terrain} onChange={setTerrain} />;
}

export const StreetSelector = { render: () => <SelectorExample initial="street" /> };
export const WaterSelector = { render: () => <SelectorExample initial="water" /> };
