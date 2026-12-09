# RideNow Chandler design study

Two homepage directions for RideNow Chandler, each with two hero treatments. Start at the concept index to try the four openings and explore the component experiments. The work is a starting point for a discussion about where to take the dealership experience next.

## The two directions

- **In motion** uses film, condensed lettering and direct inventory links. Compare the animated copper ridgelines with the riding footage from Can-Am. The visual reference is [Wonderhood’s identity for INEOS Automotive](https://worldbranddesign.com/wonderhood-design-unveils-new-visual-identity-for-ineos-automotive/).
- **Sonoran Survey** puts an inventory finder on frosted glass over a pale terrain map. Compare the edge-to-edge paper and the sheet resting on a surface.

React Router gives each option a shareable URL. Open `/#/dark/copper`, `/#/dark/can-am`, `/#/light/fullscreen` or `/#/light/surface`. The component library sits below the covers on the index and opens directly at `/#/experiments`. Hash routes also work on a static host under a repository subpath.

## Run locally

Use Node 22.12 or later and run `npm ci`. Start Vite with `npm run dev` and open `/` for the concept index. Run `npm run storybook` in another terminal to browse the components on port 6006.

Run `npm run typecheck` to check the app, stories and build configuration with strict TypeScript. Run `npm run lint` to check the source with ESLint.

All studies share one HTML entry point and React Router. Open a study from the component library, then use the study selector to switch without reloading the app. Add `?preview` to a study route to hide the study navigation.

| Study route | View |
| --- | --- |
| `/#/studies/ride-journal` | Desert photography and a question about riding together |
| `/#/studies/gear-counter` | A rider-written question for the store |
| `/#/studies/terrain-dial` | Trail, street, and water inventory with contextual inquiries |
| `/#/studies/sonoran-survey` | Side-by-sides on a light topographic map |
| `/#/studies/survey-sheet` | Fullscreen map. Move beside the Maverick’s front tire to lift the contours under the pointer |
| `/#/studies/survey-sheet-surface` | Map on a surface. Lift a printed sheet and watch a fold roll across the tabletop |
| `/#/studies/copper-relief` | A looping Blender background. Copper contour lines rise into mountains as a dashed trail winds across the map |
| `/#/studies/can-am-film` | Can-Am in motion. A film-led dealer hero featuring the original Can-Am reel and a link to Can-Am inventory |
| `/#/studies/land-water` | Dust / Wake, a hero with a draggable split between desert and watercraft photography |

## Component library

The index includes a live terrain dial, the High desert terrain map, Dust / Wake, and three control experiments: Trail Atlas, Starting Gate and Instrument Panel. Open `/#/experiments?study=dust-wake` for the slider with its vehicle offers. The corresponding studies are also available in Storybook.

The fullscreen map and its Storybook Reset button use the `shortTravel` preset. To restore the previous tuning, change `fullscreenRippleDefaults` to `fullscreenRipplePresets.original` in [rippleSettings.ts](src/studies/rippleSettings.ts). Both presets retain all six slider values.

`src/home/dealers.ts` supplies the Chandler identity and store-specific URLs. The two routed experiences live in `src/concepts/`. Earlier homepage studies use `HomeShell` for the header, inventory search and editable inquiry dialog.

The app and Storybook both load the Chandler daisyUI theme in `src/theme.css`. Use daisyUI components for controls and Tailwind utilities for layout and responsive states. Reusable components merge variants and caller overrides with `cn()` from `src/lib/cn.ts`, which combines `clsx` and `tailwind-merge`.

Inventory and search links go to the dealer’s site. The inquiry flow previews an editable draft that can be copied. The photography was generated for the concepts.

## Static build

Run `npm run build:site` to build the single-page app and Storybook into `dist/`. Serve that directory over HTTP, for example with `npm run preview`, then open `/index.html`. Storybook is available at `/storybook/`. The relative asset paths support a repository subpath on GitHub Pages.
