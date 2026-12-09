import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';
import { chandler } from '../home/dealers';
import { LandWaterHero } from './LandWaterHero';

const meta = {
  title: 'Studies/Land & Water',
  component: LandWaterHero,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LandWaterHero>;

export default meta;

const offers = {
  'Can-Am Maverick': {
    trim: '2026 X3 X ds Turbo RR',
    msrp: 'Starting MSRP $28,699',
    starts: '2026-12-01T00:00:00-07:00',
    ends: '2027-02-01T00:00:00-07:00',
    inventory: 'maverickX3',
  },
  'Sea-Doo': {
    trim: '2025 GTR 230',
    msrp: 'Starting MSRP $14,299',
    starts: '2026-10-01T00:00:00-07:00',
    ends: '2027-04-01T00:00:00-07:00',
    inventory: 'seaDoo',
  },
} as const;

function requiredElement(parent: Element, selector: string) {
  const element = parent.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`Missing ${selector} in the vehicle explorer`);
  return element;
}

function textBounds(element: Element) {
  const range = element.ownerDocument.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
}

export const ExploreBothTerrains: StoryObj<typeof meta> = {
  name: 'Dust / Wake',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const reveal = canvas.getByRole('slider', { name: 'Reveal side-by-sides' });
    const hero = requiredElement(canvasElement, '[data-split-frame]');
    const photos = [...hero.querySelectorAll('img')];
    const caption = requiredElement(hero, '[data-vehicle-caption]');
    const buttons = within(requiredElement(caption, '[data-vehicle-actions]'));
    const buttonBoxes = () =>
      buttons.getAllByRole('link').map((link) => link.getBoundingClientRect());
    // Focusing a preset may scroll its frame into view. Compare positions within the frame.
    const buttonPositions = () => {
      const frame = hero.getBoundingClientRect();
      return buttonBoxes().map(({ left, top }) => [left - frame.left, top - frame.top]);
    };
    const anchors = buttonPositions();
    await expect(photos).toHaveLength(2);
    const crops = () =>
      photos.map((photo) => {
        const { objectFit, objectPosition } = getComputedStyle(photo);
        return { objectFit, objectPosition };
      });
    const initialCrops = crops();
    await expect(initialCrops[0]).toEqual(initialCrops[1]);

    async function expectFixedPhotos() {
      const viewport = reveal.getBoundingClientRect().toJSON();
      await Promise.all(
        photos.map((photo) => expect(photo.getBoundingClientRect().toJSON()).toEqual(viewport)),
      );
      await expect(crops()).toEqual(initialCrops);
    }

    async function expectCaptionLayout(heading: HTMLElement) {
      const frame = hero.getBoundingClientRect();
      const ctas = buttonBoxes();
      const copy = [...caption.querySelectorAll('h2, p, button')].map(textBounds);
      const bounds = [...copy, ...ctas];
      const copyLeft = textBounds(heading).left;
      const top = Math.min(...bounds.map((box) => box.top));
      const bottom = Math.max(...bounds.map((box) => box.bottom));
      const heroCenter = (frame.top + frame.bottom) / 2;
      const groupCenter = (top + bottom) / 2;
      await expect(Math.abs(groupCenter - heroCenter)).toBeLessThanOrEqual(frame.height * 0.05);
      await expect(copyLeft - frame.left).toBeLessThan(frame.width * 0.12);
      await expect(Math.abs(copyLeft - ctas[0].left)).toBeLessThanOrEqual(2);
      await expect(
        bounds.every(
          (box) =>
            box.left >= frame.left &&
            box.right <= frame.right &&
            box.top >= frame.top &&
            box.bottom <= frame.bottom,
        ),
      ).toBe(true);
      await expect(buttonPositions()).toEqual(anchors);
    }

    async function expectCaption(name: keyof typeof offers, afterFade = false) {
      const active = await canvas.findByRole('heading', { name });
      const headings = canvas.getAllByRole('heading', { name: /^(Can-Am Maverick|Sea-Doo)$/ });
      await expect(headings).toHaveLength(1);
      await expect(active.closest('[data-vehicle-caption]')).toBe(caption);
      await waitFor(() => expect(active).toBeVisible());
      const offer = offers[name];
      const actions = within(caption);
      const testRide = actions.getByRole('link', { name: 'Request a test ride' });
      const explore = actions.getByRole('link', { name: `Explore ${name}` });
      await expect(testRide).toHaveAttribute('href', chandler.testRide);
      await expect(testRide).toBeVisible();
      await expect(caption).toHaveTextContent(offer.trim);
      await expect(caption).toHaveTextContent(offer.msrp);
      const now = Date.now();
      const activePromotion = now >= Date.parse(offer.starts) && now < Date.parse(offer.ends);
      const terms =
        activePromotion && actions.getByRole('button', { name: 'From 1.99% APR for 36 months' });
      if (terms) {
        await expect(terms).toBeVisible();
      } else {
        const financing = actions.getByRole('link', { name: 'Explore financing options' });
        await expect(financing).toHaveAttribute('href', chandler.financing);
      }
      await expect(explore).toHaveAttribute('href', chandler.inventory[offer.inventory]);
      await expect(explore).toBeVisible();
      await expectCaptionLayout(active);
      if (afterFade) {
        await Promise.all(
          caption.getAnimations({ subtree: true }).map((animation) => animation.finished),
        );
        await expectCaptionLayout(active);
        if (terms) {
          await userEvent.click(terms);
          const dialog = await canvas.findByRole('dialog', { name: `${name} offer details` });
          await expect(dialog).toHaveTextContent(offer.trim);
          const fullTerms = within(dialog).getByRole('link', { name: 'Full financing terms' });
          await waitFor(() => expect(fullTerms).toBeVisible());
          await userEvent.keyboard('{Escape}');
          await waitFor(() => expect(dialog).not.toBeInTheDocument());
        }
      }
    }

    await expect(reveal).toHaveAttribute('min', '0');
    await expect(reveal).toHaveAttribute('max', '100');
    await expect(reveal).toHaveValue('50');
    await expectFixedPhotos();
    await expectCaption('Can-Am Maverick');

    async function setPercentage(value: number, heading: keyof typeof offers) {
      await fireEvent.input(reveal, { target: { value: String(value) } });
      await expect(reveal).toHaveAttribute(
        'aria-valuetext',
        `${value}% side-by-sides, ${100 - value}% watercraft`,
      );
      await expectCaption(heading);
      await expectFixedPhotos();
    }

    await setPercentage(27, 'Sea-Doo');
    await setPercentage(73, 'Can-Am Maverick');
    await setPercentage(51, 'Can-Am Maverick');
    await setPercentage(50, 'Can-Am Maverick');
    await setPercentage(49, 'Sea-Doo');
    await setPercentage(50, 'Sea-Doo');

    await userEvent.click(canvas.getByRole('button', { name: 'Dirt' }));
    await expect(reveal).toHaveValue('100');
    await expectCaption('Can-Am Maverick', true);
    await expectFixedPhotos();

    await userEvent.click(canvas.getByRole('button', { name: 'Water' }));
    await expect(reveal).toHaveValue('0');
    await expectCaption('Sea-Doo', true);
    await expectFixedPhotos();

    await userEvent.click(canvas.getByRole('button', { name: 'Split' }));
    await expect(reveal).toHaveValue('50');
    await expectCaption('Sea-Doo');
    await expectFixedPhotos();
  },
};
