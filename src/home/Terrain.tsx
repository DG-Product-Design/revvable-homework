import { useId, useState } from 'react';
import type { HeroProps } from './Shared';
import { cn } from '../lib/cn';
import { InventoryLink, AskLink } from './Shared';
import { chandler } from './dealers';

const terrains = ['trail', 'street', 'water'] as const;
export type TerrainId = (typeof terrains)[number];

export interface TerrainSelectorProps {
  value: TerrainId;
  onChange: (terrain: TerrainId) => void;
  className?: string;
}

const terrainOptions = {
  trail: {
    name: 'Trail', inventory: 'Explore trail vehicles', topic: 'trail riding', needle: '-rotate-62',
    sector: '[clip-path:polygon(1%_93%,2%_76%,5%_61%,9%_47%,15%_33%,22%_22%,30%_14%,50%_93%)]',
    question: 'Which trail vehicles on your lot have room for two riders?',
  },
  street: {
    name: 'Street', inventory: 'Explore motorcycles', topic: 'street riding', needle: 'rotate-0',
    sector: '[clip-path:polygon(30%_14%,36%_9%,43%_6%,50%_5%,57%_6%,64%_9%,70%_14%,50%_93%)]',
    question: 'Which street motorcycles on your lot could I sit on to check the fit?',
  },
  water: {
    name: 'Water', inventory: 'Explore watercraft', topic: 'getting on the water', needle: 'rotate-62',
    sector: '[clip-path:polygon(70%_14%,78%_22%,85%_33%,91%_47%,95%_61%,98%_76%,99%_93%,50%_93%)]',
    question: 'Which personal watercraft on your lot have a passenger seat?',
  },
};

function Cactus({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${scale})`} d="M-3 0v-19c-8 0-11-4-11-10v-8c0-4 4-4 4 0v7c0 4 2 5 7 5v-23c0-5 6-5 6 0v16c4 0 6-2 6-6v-5c0-4 4-4 4 0v6c0 7-4 10-10 11V0Z" />;
}

function Desert() {
  return <>
    <path fill="#f7b966" d="M0 0h640v330H0z" />
    <circle cx="123" cy="132" r="26" fill="#ffe5a7" />
    <path fill="#d87b41" d="m-6 234 40-20 33-7 12-11 18-3 5-13 10-3 9-33 9-5 10 1 5-8 29 1 8 6 9 1 6 26 9 8 11 2 6 11 14 4 17 14 35 17 28 50L0 307Z" />
    <path fill="#9c4930" d="m84 207 19-11 9-18 8-3 9-33 4-1-3 32-8 16-12 11-6 6Zm49-17 7-22 3-26 6-4 4 2-3 35-3 13Zm20-1 8-27 1-21 5 1 3 17-4 15 4 7Zm20-4 3-24-3-22 6 3 8 26 11 13 11 2 5 7-16-1-7-8-1 8Z" />
    <path fill="#b75c32" d="m-4 246 27-14 36 1 26-14 14-1 9-6 15 2 16-9 16 2 14-9 19 3 22-9 21 6 20 16 18 3 17 15 30 2 30 97H0Z" />
    <path fill="#de8550" d="m-4 266 24-17 34-9 30-3 32-14 29-1 14-8 22 3-30 17-39 4-23 10-27 4-11 6-24 6-18 10Zm90 7 24-17 32-5 27-12 27-2-17 13-25 6-22 11Z" />
    <path fill="#82402b" d="m0 293 30-15 23-1 29-13 14 2 25-6 11 3 29-10 29 5 30-3 26-12 24 5 34-4 17 86H0Z" />
    <path fill="#a75b38" d="m115 327 26-20 43-17 13-10-36 2 27-9 29-1 20-7 17 1-17 11-17 2-10 6-22 6-8 8-19 8-23 20Z" />
    <g fill="#563e30"><Cactus x={76} y={294} scale={1.43} /><Cactus x={194} y={254} scale={.55} /><Cactus x={37} y={278} scale={.45} /></g>
    <g fill="#67432b"><path d="m22 325-11-18 12 10-2-20 10 21 3-28 3 25 13-12-9 16 12-4-8 10Zm148 0-10-15 10 8-3-17 9 13 6-24 2 25 10-15-4 16 13-10-10 19Z" /></g>
    <path fill="none" stroke="#6f3f2c" strokeWidth="2" opacity=".75" d="m121 215 9-4 4 1m17 34 16-5m-119 28 12-4m99-53 13-5m27 3 12 3m-113 57 14-4m102-46 7 1m-59 75 13-3m56-53 9-2m-72 64 13-5" />
  </>;
}

function Highway() {
  return <>
    <path fill="#55a7aa" d="M0 0h640v330H0z" />
    <path fill="#b7d8be" d="M221 75h63l-9-3-14 1-5-2-11 2h-14Zm126 11h65l-16-4-10 1-8-4-6 2-5-1-9 5Z" />
    <path fill="#266d79" d="m125 167 72-37 23 2 23-18 21 4 30-26 13 3 22-15 13 3 23 12 17-3 31 11 27-9 35-20 39 20 40 12v224H110Z" />
    <path fill="#185469" d="m152 170 51-26 22 3 23-20 14 2 30-20 15 1 19-12 23 10 9-2 24 16 31-12 16 4 38-22 37 14 23 23v201H145Z" />
    <path fill="#357d80" d="m165 181 52-20 23 1 23-10 33-9 29-3 23-10 27 1 27-10 28 4 33-12 21 1v216H160Z" />
    <path fill="#184f5a" d="m198 188 39-8 25-12 27-1 24-8 38 1 26-8 43-6 21-10 25 1v194H195Z" />
    <path d="M272 330c10-36 21-62 55-87 20-15 43-24 52-34 13-15-4-21-25-26-17-4-33-8-30-14 2-5 17-8 31-12 12-4 21-6 19-9-2-2-9-3-21-4l-14-1c23 1 42 0 45 5 3 4-7 8-20 13-14 5-25 9-24 13 1 2 6 4 15 5 33 6 64 14 56 31-6 15-31 33-44 51-17 23-21 43-22 69Z" fill="#f6cc69" />
    <path d="M302 330c8-31 19-57 42-78 18-18 43-31 50-43 10-17-17-23-40-29-17-4-23-7-23-10 0-5 14-9 27-14 11-4 21-6 20-8" fill="none" stroke="#7f6543" strokeWidth="2.6" />
    <path d="m286 156 10-2m8 0 12-3m79 88 12-7m-145-21 19-3m-4 17 13-2m-8 68 15-7m104-127 13-2m-7 6 9-1" fill="none" stroke="#559191" strokeWidth="2" />
  </>;
}

function Lake() {
  return <>
    <path fill="#88ced5" d="M0 0h640v330H0z" />
    <path fill="#e1efda" d="M448 127q3-7 11-6 3-10 16-9 4-14 16-13 8 1 12 9 11-1 14 8 10-1 15 5l12 2v3Zm75 18q4-6 12-5 5-7 13-6 7-8 17-2 5 5 8 5 10 0 13 4l11 4Z" />
    <path fill="#4e9da6" d="m364 197 43-13 28-22 21 3 26 9 26-7 35-20 21 6 21-4 52 21v160H365Z" />
    <path fill="#256479" d="m366 191 41-2 33-19 17 1 26 11 13-1 20-13 27-8 19-11 16 5 19 14 26-5 27 21v140H365Z" />
    <path fill="#154d60" d="m368 207 28-8 26 2 17-6 22 2 22-7 25 2 27-8 26-2 16-7 15 3 17-8 22-3 21 9v155H363Z" />
    <path fill="#36949d" d="M350 206q85 0 135-4t160-3v131H350Z" />
    <path fill="#c7e5d2" d="m406 213 36-2 39 1-21 2-22 1Zm122-4 45-3 32 1-15 2-32 1Zm-78 11 33-3 53-1-12 3-23 1-5 2-45 1Zm62 17 19-3 54 1-19 2-12 1-41 1Zm-92 9 34-4 22 1-11 3-29 2Zm152 11 23-4 37 1-13 2-11 1Zm-141 9 34-3 30 1-9 2-24 1-7 2-30 1Zm34 21 37-4 39 2-14 3-28-1-15 2Zm87 18 21-3 43 1-16 3-10-1-20 2Z" />
    <path fill="#1b7084" d="m462 228 31-2 27 1-16 2-30 1Zm78 18 43-3 32 1-20 2-21-1-8 3Zm-118 11 17-2 31 1-16 2Zm93 17 31-4 28-1-15 3-21 1-6 2Zm-71 31 33-4 32 1-5 3-26-1-14 3Zm130 12 21-4 30 1-14 2-17 2Z" />
  </>;
}

function TerrainIllustration({ value, prefix }: { value: TerrainId; prefix: string }) {
  const reference = (name: string) => `url(#${prefix}-${name})`;
  return <svg className="block h-auto w-full overflow-visible" viewBox="0 0 640 349" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id={`${prefix}-arch`}><path d="M16 325a304 304 0 0 1 608 0Z" /></clipPath>
      <clipPath id={`${prefix}-trail`}><path d="M0 0h176l144 325H0Z" /></clipPath>
      <clipPath id={`${prefix}-street`}><path d="M176 0h288L320 325Z" /></clipPath>
      <clipPath id={`${prefix}-water`}><path d="M464 0h176v325H320Z" /></clipPath>
      <pattern id={`${prefix}-ink`} width="27" height="23" patternUnits="userSpaceOnUse">
        <path d="m2 3 1.3.4m12 3 1-.5m5 9 1.5-.8M5 16l.7-.9m7 4 1 .4" fill="none" stroke="#fff6d6" strokeWidth=".85" opacity=".33" />
      </pattern>
    </defs>
    <path d="M7 325a313 313 0 0 1 626 0" fill="none" stroke="#104753" strokeWidth="5" />
    <g clipPath={reference('arch')}>
      <g clipPath={reference('trail')}><Desert /></g>
      <g clipPath={reference('street')}><Highway /></g>
      <g clipPath={reference('water')}>
        <g transform="translate(640 330) scale(1.15) translate(-640 -330)"><Lake /></g>
      </g>
      <path d="M176 0 320 325 464 0" fill="none" stroke="var(--color-base-100)" strokeWidth="5" strokeLinejoin="round" />
      <path fill={reference('ink')} d="M0 0h640v327H0z" />
    </g>
    <g className={cn('origin-[320px_325px] transition-transform duration-260 ease-[cubic-bezier(.2,.7,.25,1)] motion-reduce:transition-none', terrainOptions[value].needle)}>
      <path d="M310 325 317 151q3-10 6 0l7 174Z" fill="#183e40" />
      <path d="m312 323 6-174q2-7 4 0l6 174Z" fill="#ffcb15" />
    </g>
    <circle cx="320" cy="325" r="21" fill="#104753" stroke="var(--color-base-100)" strokeWidth="6" />
  </svg>;
}

export function TerrainSelector({ value, onChange, className }: TerrainSelectorProps) {
  const prefix = useId();
  return <fieldset className={cn('m-0 w-full max-w-212 min-w-0 self-center border-0 p-0 font-sans text-secondary', className)}>
    <legend className="sr-only">Choose your riding terrain</legend>
    <div className="relative isolate w-full">
      <TerrainIllustration value={value} prefix={prefix} />
      {terrains.map(key => (
        // eslint-disable-next-line jsx-a11y/label-has-associated-control -- This illustration sector activates the named radio below.
        <label aria-hidden="true" key={key} htmlFor={`${prefix}-${key}-input`} className={cn('absolute inset-0 cursor-pointer', terrainOptions[key].sector)} />
      ))}
    </div>
    <div className="mx-[2%] mt-[clamp(.6rem,1.7vw,1.3rem)] grid grid-cols-3">
      {terrains.map(key => (
        <label key={key} htmlFor={`${prefix}-${key}-input`} className="group relative flex cursor-pointer items-center justify-center not-first:before:absolute not-first:before:left-0 not-first:before:h-[55%] not-first:before:w-px not-first:before:bg-secondary/37">
          <input className="peer sr-only" id={`${prefix}-${key}-input`} type="radio" name={prefix} value={key}
            aria-label={terrainOptions[key].name} checked={value === key} onChange={() => onChange(key)} />
          <span className={cn(
            'grid min-h-11 w-[78%] place-items-center rounded-lg text-[clamp(1.15rem,2.2vw,1.7rem)] leading-[1.15] font-[750] tracking-tighter',
            'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-secondary',
            value === key ? 'bg-primary text-primary-content forced-colors:border-2 forced-colors:border-[Highlight]' : 'group-hover:bg-secondary/10',
          )}>{terrainOptions[key].name}</span>
        </label>
      ))}
    </div>
  </fieldset>;
}

export function TerrainHero({ dealer = chandler, onAsk }: HeroProps) {
  const [terrain, setTerrain] = useState<TerrainId>('trail');
  const selected = terrainOptions[terrain];
  return <section className="bg-base-100 font-sans text-secondary" aria-label="Find a ride by terrain">
    <div className={cn(
      'mx-auto grid max-w-172 justify-items-center gap-6 px-[clamp(1rem,4vw,2rem)] pt-9 pb-9.5',
      'min-[801px]:min-h-[clamp(29rem,40vw,40rem)] min-[801px]:max-w-376 min-[801px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)]',
      'min-[801px]:content-center min-[801px]:items-end min-[801px]:justify-items-stretch min-[801px]:gap-x-[clamp(1rem,4vw,5rem)] min-[801px]:gap-y-9',
      'min-[801px]:px-[clamp(1.25rem,5.3vw,5.2rem)] min-[801px]:py-[clamp(2.5rem,6vw,6rem)]',
    )}>
      <div className="text-center min-[801px]:col-start-1 min-[801px]:row-start-1 min-[801px]:text-start">
        <h1 className="font-terrain text-[clamp(3.45rem,11.9vw,6.3rem)] leading-[0.93] font-black tracking-[-0.085em] italic min-[801px]:text-[clamp(4.1rem,7vw,7.9rem)]">
          Dial in your <span className={cn(
            'mx-auto block w-fit min-[801px]:mx-0 after:mt-[.07em] after:ml-[.05em] after:block after:h-[.15em] after:w-[98%] after:bg-primary',
            'after:[clip-path:polygon(0_73%,7%_44%,19%_27%,38%_11%,58%_4%,78%_15%,95%_44%,100%_62%,84%_47%,69%_45%,46%_54%,27%_72%,1%_100%)]',
          )}>weekend.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-[36ch] text-[clamp(1rem,1.45vw,1.23rem)] leading-snug text-secondary/85 min-[801px]:mx-0 min-[801px]:mt-5 min-[801px]:max-w-[29ch]">
          Choose where you want to ride. See what’s at {dealer.shortName}.
        </p>
      </div>
      <TerrainSelector value={terrain} onChange={setTerrain} className="min-[801px]:col-start-2 min-[801px]:row-span-2 min-[801px]:row-start-1" />
      <div className="flex flex-col items-center gap-2.5 self-start text-center min-[801px]:col-start-1 min-[801px]:row-start-2 min-[801px]:items-start min-[801px]:text-start" aria-live="polite">
        <InventoryLink href={dealer.inventory[terrain]}>{selected.inventory}</InventoryLink>
        <AskLink onClick={() => onAsk(selected.question)}>Ask {dealer.shortName} about {selected.topic}</AskLink>
      </div>
    </div>
  </section>;
}
