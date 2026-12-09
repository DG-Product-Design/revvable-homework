export interface HomepageConcept<Variant extends string = string> {
  id: 'dark' | 'light';
  name: string;
  label: string;
  description: string;
  variants: readonly { id: Variant; label: string }[];
}

export const concepts = {
  dark: {
    id: 'dark',
    name: 'In motion',
    label: 'Dark concept',
    description:
      'Give the rider a sense of place before showing inventory. Compare a copper landscape that rises out of the dark with a film shot on roads and trails.',
    variants: [
      { id: 'copper', label: 'Copper relief' },
      { id: 'can-am', label: 'Can-Am film' },
    ],
  },
  light: {
    id: 'light',
    name: 'Sonoran Survey',
    label: 'Light concept',
    description:
      'Start with the shopping tools. Frosted glass keeps them legible while a relief map moves beneath the Maverick or lifts off the tabletop.',
    variants: [
      { id: 'fullscreen', label: 'Fullscreen paper map' },
      { id: 'surface', label: 'Map on a surface' },
    ],
  },
} as const satisfies Record<'dark' | 'light', HomepageConcept>;

export type DarkVariant = (typeof concepts.dark.variants)[number]['id'];
export type LightVariant = (typeof concepts.light.variants)[number]['id'];
