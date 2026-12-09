import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon } from '../components/Icons';
import { Dialog } from '../components/Dialog';
import { DealerBrand } from '../home/Shared';
import { chandler, type Dealer } from '../home/dealers';
import { cn } from '../lib/cn';
import dustSmall from '../../assets/studies/dust-overhead-800.webp';
import dustLarge from '../../assets/studies/dust-overhead-1600.webp';
import wakeSmall from '../../assets/studies/wake-800.webp';
import wakeLarge from '../../assets/studies/wake-1600.webp';
import './land-water.css';

const views = [
  ['Dirt', 100],
  ['Split', 50],
  ['Water', 0],
] as const;
const otherSide = (amount: number) => (amount >= 50 ? 0 : 100);
const offers = {
  dirt: {
    headline: 'Can-Am Maverick',
    trim: '2026 X3 X ds Turbo RR',
    msrp: '$28,699',
    pricingUrl:
      'https://can-am.brp.com/off-road/us/en/models/previous-models/2026/maverick-x3.html',
    termsUrl: 'https://www.ridenowchandler.com/shop-brp/can-am',
    apr: '1.99%',
    starts: Date.parse('2026-12-01T00:00:00-07:00'),
    ends: Date.parse('2027-02-01T00:00:00-07:00'),
    validThrough: 'January 31, 2027',
  },
  water: {
    headline: 'Sea-Doo',
    trim: '2025 GTR 230',
    msrp: '$14,299',
    pricingUrl: 'https://sea-doo.brp.com/us/en/models/previous-models/2025/gtr.html',
    termsUrl: 'https://www.swampfoxmotorsports.net/regional-promotions/promotion/25806',
    apr: '1.99%',
    starts: Date.parse('2026-10-01T00:00:00-07:00'),
    ends: Date.parse('2027-04-01T00:00:00-07:00'),
    validThrough: 'March 31, 2027',
  },
};

type RevealScene = {
  position: number;
  side: keyof typeof offers;
  hasSwitched: boolean;
};

export function LandWaterHero({
  dealer = chandler,
  embedded = false,
}: {
  dealer?: Dealer;
  embedded?: boolean;
}) {
  const [amount, setAmount] = useState(50);
  const [scene, setScene] = useState<RevealScene>({
    position: 50,
    side: 'dirt',
    hasSwitched: false,
  });
  const [playing, setPlaying] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const position = useRef(50);
  const frame = useRef<number | null>(null);

  const moveTo = useCallback((next: number, smooth: boolean) => {
    if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    frame.current = null;
    setAmount(next);

    function draw(value: number) {
      position.current = value;
      setScene((previous) => {
        let { side } = previous;
        if (value !== 50) side = value > 50 ? 'dirt' : 'water';
        return {
          position: value,
          side,
          hasSwitched: previous.hasSwitched || side !== previous.side,
        };
      });
    }

    const start = position.current;
    if (
      !smooth ||
      start === next ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      draw(next);
      return;
    }

    const startTime = performance.now();
    function step(time: number) {
      const progress = Math.min(1, Math.max(0, (time - startTime) / 650));
      if (progress === 1) {
        draw(next);
        frame.current = null;
        return;
      }
      const eased = progress * progress * (3 - 2 * progress);
      draw(start + (next - start) * eased);
      frame.current = window.requestAnimationFrame(step);
    }
    frame.current = window.requestAnimationFrame(step);
  }, []);

  useEffect(
    () => () => {
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    },
    [],
  );

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => moveTo(otherSide(position.current), true), 4000);
    const pauseIfHidden = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', pauseIfHidden);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', pauseIfHidden);
    };
  }, [playing, moveTo]);

  function choose(value: number, smooth: boolean) {
    setPlaying(false);
    moveTo(value, smooth);
  }

  function takeControl() {
    setPlaying(false);
    if (frame.current !== null) moveTo(Math.round(position.current), false);
  }

  function toggleCycle() {
    if (playing) {
      takeControl();
    } else {
      setPlaying(true);
      moveTo(otherSide(position.current), true);
    }
  }

  const offer = offers[scene.side];
  const now = Date.now();
  const promotionActive = now >= offer.starts && now < offer.ends;
  const inventoryUrl =
    scene.side === 'dirt'
      ? dealer.inventory.maverickX3 || dealer.inventory.sideBySides
      : dealer.inventory.seaDoo || dealer.inventory.water;
  const splitStyle: CSSProperties & { '--split': string } = { '--split': `${scene.position}%` };
  return (
    <section
      className={cn('land-water', embedded && 'land-water--embedded')}
      aria-label="Dust and Wake vehicle explorer"
    >
      {!embedded && (
        <header className="lw-heading">
          <h1>
            Dust <span>/</span> Wake
          </h1>
          <DealerBrand dealer={dealer} />
        </header>
      )}
      <div className="lw-frame" style={splitStyle}>
        <div className="lw-scene">
          <img
            src={dustLarge}
            srcSet={`${dustSmall} 800w, ${dustLarge} 1600w`}
            sizes="100vw"
            width="1600"
            height="800"
            fetchPriority="high"
            draggable="false"
            alt="Overhead view of a two-seat side-by-side trailing dust, with a helmeted driver in a sleeveless top beside an empty gray passenger seat."
          />
        </div>
        <div className="lw-scene lw-overlay">
          <img
            src={wakeLarge}
            srcSet={`${wakeSmall} 800w, ${wakeLarge} 1600w`}
            sizes="100vw"
            width="1600"
            height="800"
            draggable="false"
            alt="Seen from directly overhead, a red jet ski carves a white wake through deep teal water."
          />
        </div>
        <input
          className="lw-range"
          type="range"
          min="0"
          max="100"
          step="1"
          value={amount}
          aria-label="Reveal side-by-sides"
          aria-valuetext={`${amount}% side-by-sides, ${100 - amount}% watercraft`}
          onFocus={takeControl}
          onPointerDown={takeControl}
          onChange={(event) => choose(Number(event.target.value), false)}
        />
        <div className="lw-seam" aria-hidden="true" />
        <div className="lw-handle" aria-hidden="true">
          <Icon name="chevron" size={18} />
          <Icon name="chevron" size={18} />
        </div>
        <div className="lw-caption">
          <div key={scene.side} className="lw-copy" data-enter={scene.hasSwitched || undefined}>
            <p className="lw-discipline">{offer.trim}</p>
            <h2>{offer.headline}</h2>
            <p className="lw-detail">
              <span className="lw-msrp">Starting MSRP {offer.msrp}</span>
              {promotionActive ? (
                <button
                  type="button"
                  className="lw-financing"
                  aria-haspopup="dialog"
                  onFocus={takeControl}
                  onClick={() => {
                    takeControl();
                    setOfferOpen(true);
                  }}
                >
                  From {offer.apr} APR for 36 months<sup aria-hidden="true">*</sup>
                </button>
              ) : (
                <a
                  className="lw-financing"
                  href={dealer.financing || offer.termsUrl}
                  onFocus={takeControl}
                >
                  Explore financing options
                </a>
              )}
            </p>
          </div>
          <div className="lw-actions">
            {dealer.testRide && (
              <a
                className="lw-test-ride"
                href={dealer.testRide}
                onFocus={takeControl}
                aria-label="Request a test ride"
              >
                <span>
                  <span className="lw-request-prefix">Request a </span>test ride
                </span>
              </a>
            )}
            <a
              className="lw-explore"
              href={inventoryUrl}
              aria-label={`Explore ${offer.headline}`}
              onFocus={takeControl}
            >
              Explore <Icon name="arrow" size={14} />
            </a>
          </div>
        </div>
      </div>
      {!embedded && (
        <div className="lw-controls">
          <div role="group" aria-label="Choose a view" className="lw-presets">
            {views.map(([label, value]) => (
              <button
                type="button"
                key={label}
                aria-pressed={amount === value}
                onClick={() => choose(value, true)}
              >
                {label}
              </button>
            ))}
          </div>
          <button className="lw-play" type="button" onClick={toggleCycle}>
            <span className={playing ? 'lw-pause-icon' : 'lw-play-icon'} aria-hidden="true" />
            {playing ? 'Pause' : 'Cycle views'}
          </button>
        </div>
      )}
      {offerOpen && (
        <Dialog title={`${offer.headline} offer details`} close={() => setOfferOpen(false)}>
          <div className="mt-4 grid gap-3">
            <p>
              <strong>{offer.trim}</strong>
              <br />
              Starting U.S. MSRP of {offer.msrp} excludes transportation and dealer preparation.
              Dealer prices may vary.
            </p>
            <p>
              BRP offers financing from {offer.apr} APR for 36 months to qualified buyers on
              eligible new, unused models at participating dealers through {offer.validThrough}. A
              down payment may be required.
            </p>
            <p>
              At this rate, monthly payments are $28.64 per $1,000 financed. Ask {dealer.shortName}{' '}
              about availability for the unit you’re considering.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold underline underline-offset-4">
              <a href={offer.pricingUrl}>Manufacturer pricing</a>
              <a href={offer.termsUrl}>Full financing terms</a>
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
}
