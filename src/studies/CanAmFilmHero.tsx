import film from '../../assets/videos/can-am-hero.mp4';
import poster from '../../assets/videos/can-am-poster.webp';
import { DealerBrand } from '../home/Shared';
import { chandler, type Dealer } from '../home/dealers';
import { Icon } from '../components/Icons';
import { useHeroPlayback } from './useHeroPlayback';
import './can-am-film.css';

export function CanAmFilmHero({ dealer = chandler }: { dealer?: Dealer }) {
  const { videoRef, playing, togglePlayback, onPlaying, onPause } = useHeroPlayback();

  return (
    <main className="can-am-film" aria-labelledby="can-am-film-title">
      <header className="can-am-film__masthead">
        <DealerBrand dealer={dealer} />
        <a className="can-am-film__ride" href={dealer.testRide}>
          Request a test ride
        </a>
      </header>
      <div className="can-am-film__screen">
        <video
          ref={videoRef}
          src={film}
          poster={poster}
          width="1920"
          height="1080"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Can-Am three-wheelers, ATVs, side-by-sides and motorcycles on the road and trail."
          onPlaying={onPlaying}
          onPause={onPause}
        />
        <button className="can-am-film__playback" type="button" onClick={togglePlayback}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M3 2h3.5v12H3zm6.5 0H13v12H9.5z' : 'M4 2v12l9-6z'} />
          </svg>
          {playing ? 'Pause film' : 'Play film'}
        </button>
      </div>
      <div className="can-am-film__caption">
        <h1 id="can-am-film-title">
          Can-Am <span>in motion.</span>
        </h1>
        <a className="can-am-film__shop btn" href={dealer.inventory.canAm}>
          Shop Can-Am <Icon name="arrow" size={20} />
        </a>
      </div>
    </main>
  );
}
