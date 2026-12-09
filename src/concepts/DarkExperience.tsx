import type { DarkVariant } from './directions';
import { Icon } from '../components/Icons';
import { chandler } from '../home/dealers';
import { useHeroPlayback } from '../studies/useHeroPlayback';
import copperFilm from '../../design-studies/copper-relief.mp4';
import copperPoster from '../../design-studies/copper-relief.webp';
import canAmFilm from '../../assets/videos/can-am-hero.mp4';
import canAmPoster from '../../assets/videos/can-am-poster.webp';

interface CampaignFilmData {
  src: string;
  poster: string;
  title: [string, string];
  description: string;
  action: string;
  href: string;
  label: string;
}

const films: Record<DarkVariant, CampaignFilmData> = {
  copper: {
    src: copperFilm,
    poster: copperPoster,
    title: ['Past the', 'pavement.'],
    description: 'Explore side-by-sides for Arizona’s desert trails.',
    action: 'Shop side-by-sides',
    href: chandler.inventory.sideBySides,
    label: 'Copper contours rise into mountains as a dashed trail crosses the ridges.',
  },
  'can-am': {
    src: canAmFilm,
    poster: canAmPoster,
    title: ['The Can-Am', 'lineup.'],
    description: 'Explore side-by-sides, ATVs and three-wheelers in Chandler.',
    action: 'Shop Can-Am',
    href: chandler.inventory.canAm,
    label: 'Can-Am vehicles travel through forest trails, sand and open roads.',
  },
};

const vehicleLinks = [
  ['Side-by-sides', chandler.inventory.sideBySides],
  ['Motorcycles', chandler.inventory.street],
  ['Watercraft', chandler.inventory.water],
];

const mastheadLink =
  'inline-flex min-h-11 items-center font-[550] underline-offset-1 hover:text-[#ffcc8c] hover:underline';

function DealerMasthead() {
  return (
    <header className="flex min-h-[clamp(4.2rem,5vw,5.3rem)] items-center gap-[clamp(1.5rem,3.7vw,5rem)] border-b border-[#3a3b36] bg-[#151716] px-(--deck-gutter) py-2 [@media(width<=51rem)]:grid [@media(width<=51rem)]:grid-cols-[1fr_auto] [@media(width<=51rem)]:gap-x-[0.8rem] [@media(width<=51rem)]:gap-y-0 [@media(width<=51rem)]:pt-[0.35rem] [@media(width<=51rem)]:pb-0">
      <div className="mr-auto flex items-center gap-[clamp(0.8rem,1.2vw,1.35rem)] whitespace-nowrap [@media(width<=51rem)]:min-h-11 [@media(width<=37rem)]:gap-[0.6rem]">
        <img
          className="h-auto w-[clamp(7rem,10.8vw,10.3rem)] [@media(width<=37rem)]:w-[clamp(5.6rem,25vw,7rem)]"
          src={chandler.logo}
          alt={chandler.brandName}
          width="342"
          height="72"
        />
        <span className="border-l border-[#53544e] pl-[clamp(0.8rem,1.2vw,1.35rem)] text-[0.84rem] text-[#d1d0c7] [@media(width<=37rem)]:pl-[0.6rem] [@media(width<=37rem)]:text-[0.75rem]">
          Chandler, AZ
        </span>
      </div>
      <nav
        className="flex items-center gap-[clamp(1.15rem,2.4vw,3.25rem)] text-[0.9rem] [@media(width<=51rem)]:col-span-full [@media(width<=51rem)]:row-start-2 [@media(width<=51rem)]:gap-[clamp(1.2rem,5vw,2.6rem)] [@media(width<=51rem)]:border-t [@media(width<=51rem)]:border-[#3a3b36] [@media(width<=37rem)]:text-[0.82rem]"
        aria-label="Dealership"
      >
        <a className={mastheadLink} href={chandler.inventory.all}>
          Inventory
        </a>
        <a className={mastheadLink} href={chandler.financing}>
          Financing
        </a>
        <a className={mastheadLink} href={chandler.service}>
          Parts &amp; service
        </a>
      </nav>
      <a
        className={`${mastheadLink} gap-[0.8rem] text-[0.87rem] [@media(width<=51rem)]:justify-self-end [@media(width<=37rem)]:gap-[0.35rem] [@media(width<=37rem)]:text-[0.78rem] [&_svg]:shrink-0 [&_svg]:-rotate-38 [@media(width<=22rem)]:[&_svg]:hidden`}
        href={chandler.testRide}
      >
        Request a test ride <Icon name="arrow" size={16} />
      </a>
    </header>
  );
}

function CampaignFilm({ film }: { film: CampaignFilmData }) {
  const { videoRef, playing, togglePlayback, onPlaying, onPause } = useHeroPlayback();
  return (
    <section
      className="relative isolate flex min-h-[clamp(26rem,min(46vw,64svh),49rem)] flex-1 items-end bg-[#202121] after:pointer-events-none after:absolute after:inset-0 after:-z-1 after:bg-[linear-gradient(90deg,rgb(9_12_10/0.57),rgb(9_12_10/0.21)_39%,transparent_66%),linear-gradient(0deg,rgb(8_10_9/0.60),transparent_50%)] [@media(width<=37rem)]:min-h-[max(24.5rem,57svh)] [@media(width<=37rem)]:after:bg-[linear-gradient(0deg,rgb(9_12_10/0.79),rgb(9_12_10/0.50)_33%,transparent_70%)]"
      aria-labelledby="dark-film-title"
    >
      <video
        className="absolute inset-0 -z-2 size-full object-cover object-[52%_center]"
        ref={videoRef}
        src={film.src}
        poster={film.poster}
        preload="none"
        muted
        loop
        playsInline
        aria-label={film.label}
        onPlaying={onPlaying}
        onPause={onPause}
      />
      <div className="px-(--deck-gutter) pt-[clamp(4rem,9vw,10rem)] pb-[clamp(2rem,4.8vw,5.3rem)] [@media(width<=37rem)]:w-full [@media(width<=37rem)]:pt-[4.75rem] [@media(width<=37rem)]:pb-8">
        <h1
          id="dark-film-title"
          className="-ml-[0.047em] font-chakra text-[clamp(4.7rem,8.9vw,10rem)] leading-[0.84] font-bold tracking-[-0.048em] text-[#f8f4ea] uppercase [@media(37rem<width<=51rem)]:text-[clamp(4rem,10.75vw,6rem)] [@media(width<=37rem)]:text-[clamp(3.05rem,11.75vw,4.85rem)]"
        >
          {film.title[0]} <br />
          {film.title[1]}
        </h1>
        <p className="mt-[clamp(1.2rem,1.85vw,2.15rem)] mb-[clamp(1.25rem,1.85vw,2.15rem)] text-[clamp(0.94rem,1.14vw,1.2rem)] leading-[1.45] text-pretty text-[#faf8f1] [@media(width<=37rem)]:mt-4 [@media(width<=37rem)]:mb-[1.15rem] [@media(width<=37rem)]:max-w-[28ch]">
          {film.description}
        </p>
        <a
          className="relative isolate inline-flex min-h-[3.2rem] items-center justify-between gap-[1.8rem] px-[1.25rem] py-[0.8rem] text-[0.93rem] font-[680] text-[#1c1e1b] no-underline before:absolute before:inset-0 before:-z-1 before:bg-[#f1ebdc] before:[clip-path:polygon(0_0,100%_0,100%_calc(100%_-_0.48rem),calc(100%_-_0.48rem)_100%,0_100%)] hover:before:bg-[#ffd397]"
          href={film.href}
        >
          {film.action}
          <Icon name="arrow" size={20} />
        </a>
      </div>
      <button
        type="button"
        className="absolute right-(--deck-gutter) bottom-[clamp(1.5rem,3.1vw,3.5rem)] inline-flex min-h-11 cursor-pointer items-center gap-[0.65rem] rounded-[2px] border border-[#c9c9bda6] bg-[#151816d9] px-[0.9rem] py-[0.6rem] text-[0.8rem] leading-[1.2] font-semibold text-[#fffaf0] hover:border-[#fffaf0] hover:bg-[#151816] [@media(width<=37rem)]:top-[0.85rem] [@media(width<=37rem)]:bottom-auto"
        onClick={togglePlayback}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M3 2h3.5v12H3zm6.5 0H13v12H9.5z' : 'M4 2v12l9-6z'} />
        </svg>
        {playing ? 'Pause film' : 'Play film'}
      </button>
    </section>
  );
}

export default function DarkExperience({ variant = 'copper' }: { variant?: DarkVariant }) {
  const film = films[variant] || films.copper;
  return (
    <div className="flex min-h-[calc(100svh_-_52px)] flex-col bg-[#181a19] font-sans text-[#f4f0e4] [--deck-gutter:clamp(1.25rem,4.6vw,6rem)] [@media(width<=37rem)]:[--deck-gutter:clamp(1.05rem,5vw,1.75rem)] [&_:is(a,button):focus-visible]:outline-3 [&_:is(a,button):focus-visible]:outline-offset-3 [&_:is(a,button):focus-visible]:outline-[#ffbe6e]">
      <DealerMasthead />
      <main className="flex flex-1 flex-col">
        <CampaignFilm key={film.src} film={film} />
        <nav
          className="grid min-h-[clamp(5rem,6.65vw,7rem)] grid-cols-[0.78fr_repeat(3,1fr)] items-center border-t border-[#494b44] bg-[#202220] px-(--deck-gutter) py-[0.95rem] [@media(width<=51rem)]:grid-cols-3 [@media(width<=51rem)]:py-3"
          aria-label="Shop by vehicle"
        >
          <span
            aria-hidden="true"
            className="pr-4 text-[0.85rem] text-[#c1c0b5] [@media(width<=51rem)]:col-span-full [@media(width<=51rem)]:mb-[0.22rem] [@media(width<=51rem)]:text-[0.78rem]"
          >
            Shop by vehicle
          </span>
          {vehicleLinks.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="flex min-h-11 items-center justify-between gap-[0.6rem] border-l border-[#53544e] px-[clamp(0.85rem,2vw,2.6rem)] py-[0.55rem] font-chakra text-[clamp(1.05rem,1.5vw,1.65rem)] leading-[1.2] font-bold tracking-[-0.04em] no-underline last:pr-0 hover:text-[#ffd397] [@media(width<=51rem)]:first-of-type:border-l-0 [@media(width<=51rem)]:first-of-type:pl-0 [@media(width<=37rem)]:gap-[0.15rem] [@media(22rem<width<=37rem)]:px-[0.66rem] [@media(width<=37rem)]:py-[0.3rem] [@media(width<=37rem)]:text-[clamp(0.84rem,3.42vw,1.15rem)] [@media(width<=22rem)]:px-[0.42rem] [&_svg]:shrink-0 [&_svg]:-rotate-38 [@media(width<=37rem)]:[&_svg]:w-[13px]"
            >
              {name}
              <Icon name="arrow" size={17} />
            </a>
          ))}
        </nav>
      </main>
    </div>
  );
}
