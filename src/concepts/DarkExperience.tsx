import type { DarkVariant } from './directions';
import { Icon } from '../Icons';
import { chandler } from '../home/dealers';
import { useHeroPlayback } from '../studies/useHeroPlayback';
import copperFilm from '../../design-studies/copper-relief.mp4';
import copperPoster from '../../design-studies/copper-relief.webp';
import canAmFilm from '../../assets/videos/can-am-hero.mp4';
import canAmPoster from '../../assets/videos/can-am-poster.webp';
import './dark-experience.css';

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

function DealerMasthead() {
  return (
    <header className="dark-dealer__masthead">
      <div className="dark-dealer__brand">
        <img src={chandler.logo} alt={chandler.brandName} width="342" height="72" />
        <span>Chandler, AZ</span>
      </div>
      <nav className="dark-dealer__navigation" aria-label="Dealership">
        <a href={chandler.inventory.all}>Inventory</a>
        <a href={chandler.financing}>Financing</a>
        <a href={chandler.service}>Parts &amp; service</a>
      </nav>
      <a className="dark-dealer__test-ride" href={chandler.testRide}>
        Request a test ride <Icon name="arrow" size={16} />
      </a>
    </header>
  );
}

function CampaignFilm({ film }: { film: CampaignFilmData }) {
  const { videoRef, playing, togglePlayback, onPlaying, onPause } = useHeroPlayback();
  return (
    <section className="dark-dealer__film" aria-labelledby="dark-film-title">
      <video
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
      <div className="dark-dealer__headline">
        <h1 id="dark-film-title">
          {film.title[0]} <br />
          {film.title[1]}
        </h1>
        <p>{film.description}</p>
        <a className="dark-dealer__shop" href={film.href}>
          {film.action}
          <Icon name="arrow" size={20} />
        </a>
      </div>
      <button type="button" className="dark-dealer__playback" onClick={togglePlayback}>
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
    <div className="dark-dealer">
      <DealerMasthead />
      <main className="dark-dealer__main">
        <CampaignFilm key={film.src} film={film} />
        <nav className="dark-dealer__categories" aria-label="Shop by vehicle">
          <span aria-hidden="true">Shop by vehicle</span>
          {vehicleLinks.map(([name, href]) => (
            <a key={name} href={href}>
              {name}
              <Icon name="arrow" size={17} />
            </a>
          ))}
        </nav>
      </main>
    </div>
  );
}
