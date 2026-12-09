import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { cn } from '../lib/cn';
import copper from '../../design-studies/copper-relief.webp';
import canAm from '../../assets/videos/can-am-poster.webp';
import surface from '../../assets/studies/survey-sheet-poster.webp';
import terrain from '../../assets/studies/survey-sheet-field.webp';
import maverick from '../../assets/home/sonoran-maverick-768.webp';
import { concepts, type HomepageConcept } from './directions';
import ExperimentLibrary from './ExperimentLibrary';

const indexLink =
  'inline-flex min-h-11 items-center text-[0.86rem] underline-offset-[0.3em] hover:underline aria-[current=page]:underline';

const variantPreviews: Record<string, { image: string; description: string }> = {
  copper: {
    image: copper,
    description:
      'Luminous copper contours rise into mountains as a dashed trail crosses the terrain.',
  },
  'can-am': {
    image: canAm,
    description: 'A Can-Am film takes the opening across forest trails, sand and open roads.',
  },
  fullscreen: {
    image: terrain,
    description:
      'A relief map fills the screen and ripples beneath the Maverick as the pointer moves.',
  },
  surface: {
    image: surface,
    description:
      'A printed terrain map lifts off the tabletop beside the shopping tools and Maverick.',
  },
};

function DirectionCover({
  concept,
  variant,
}: {
  concept: HomepageConcept;
  variant: HomepageConcept['variants'][number];
}) {
  const { id } = concept;
  const dark = id === 'dark';
  const preview = variantPreviews[variant.id];
  return (
    <article className="flex min-w-0 flex-col">
      <Link
        className={cn(
          'group relative isolate flex aspect-[1.68] flex-col justify-between overflow-hidden p-[clamp(1.15rem,2.2vw,2.4rem)] [@media(width<=46rem)]:aspect-[1.86]',
          dark
            ? 'bg-[#201b19] text-[#fff7e8] before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(0deg,#110f0b94,transparent_46%,#110f0b4d)]'
            : 'bg-[#ede9d8] text-[#25332b]',
        )}
        to={`/${id}/${variant.id}`}
        aria-label={`Open ${variant.label}`}
      >
        <img className="absolute inset-0 -z-2 size-full object-cover" src={preview.image} alt="" />
        {!dark && (
          <img
            className="absolute top-[11%] -right-[1%] -z-1 h-[67%] w-[73%] object-contain drop-shadow-[0_0.6rem_0.45rem_#302d212b]"
            src={maverick}
            width="768"
            height="401"
            alt=""
          />
        )}
        <div className="flex items-center justify-between gap-2 text-[clamp(0.8rem,1.05vw,1rem)] font-[650]">
          <span>{concept.label}</span>
          <span
            className={cn(
              'inline-grid size-[2.35rem] place-items-center rounded-full motion-safe:[&_svg]:transition-transform motion-safe:[&_svg]:duration-180 motion-safe:[&_svg]:ease-out motion-safe:group-hover:[&_svg]:translate-x-[3px] motion-safe:group-focus-visible:[&_svg]:translate-x-[3px]',
              dark ? 'bg-[#faf8e9] text-[#202320]' : 'bg-[#26382c] text-[#fffef4]',
            )}
            aria-hidden="true"
          >
            <Icon name="arrow" size={23} />
          </span>
        </div>
        <h2
          className={cn(
            'text-[clamp(2.2rem,4.3vw,4.7rem)] leading-[0.94] [@media(width<=46rem)]:text-[clamp(2.3rem,7.5vw,4.1rem)]',
            dark
              ? 'font-barlow font-extrabold tracking-[-0.025em] uppercase italic'
              : '[font-family:Georgia,serif] font-normal tracking-[-0.06em]',
          )}
        >
          {variant.label}
        </h2>
      </Link>
      <p className="mt-[1.1rem] mb-[0.8rem] max-w-[56ch] text-[clamp(0.95rem,1.1vw,1.06rem)] leading-[1.48] text-[#444a42] [@media(width<=46rem)]:mt-[0.85rem] [@media(width<=46rem)]:mb-3">
        {preview.description}
      </p>
    </article>
  );
}

export default function ConceptIndex({ showExperiments = false }: { showExperiments?: boolean }) {
  useLayoutEffect(() => {
    document.title = showExperiments
      ? 'Component library · Revvable'
      : 'Homepage directions · Revvable';
    if (showExperiments) {
      const target = document.getElementById('experiments');
      target?.scrollIntoView();
      target?.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [showExperiments]);

  return (
    <div className="min-h-svh bg-[#f7f8f4] font-sans text-[#202320] [--hub-gutter:clamp(1rem,4.5vw,4.75rem)] [--hub-width:min(96rem,calc(100%_-_2_*_var(--hub-gutter)))] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-3 [&_a:focus-visible]:outline-[#196b63]">
      <header className="mx-auto flex min-h-17 w-(--hub-width) items-center justify-between gap-4 border-b border-[#cbcec5]">
        <Link
          to="/"
          className="inline-flex items-baseline gap-[0.9rem] text-[1.38rem] font-[750] tracking-[-0.055em]"
          aria-label="Revvable design study home"
        >
          Revvable
          <span className="text-[0.84rem] font-[450] tracking-[-0.01em] text-[#535950] [@media(width<=32rem)]:hidden">
            Design study
          </span>
        </Link>
        <nav className="flex items-center gap-[clamp(1rem,2.5vw,2.6rem)]" aria-label="Study index">
          <Link className={indexLink} to="/" aria-current={!showExperiments ? 'page' : undefined}>
            Concepts
          </Link>
          <Link
            className={indexLink}
            to="/experiments"
            aria-current={showExperiments ? 'page' : undefined}
          >
            Component library
          </Link>
        </nav>
      </header>
      <main>
        <section
          id="directions"
          className="mx-auto w-(--hub-width) pb-[clamp(1.25rem,2.25vw,2.5rem)]"
          aria-labelledby="direction-title"
        >
          <div className="grid grid-cols-[minmax(0,1.65fr)_minmax(16rem,0.75fr)] items-end gap-[clamp(1.25rem,5vw,6.5rem)] pt-[clamp(2.5rem,5.5vw,6rem)] pb-[clamp(1.75rem,2.8vw,3rem)] [@media(46.01rem<=width<=58rem)]:grid-cols-[1.45fr_1fr] [@media(46.01rem<=width<=58rem)]:gap-x-8 [@media(width<=46rem)]:block">
            <h1
              className="text-[clamp(3rem,6.7vw,7.25rem)] leading-[0.93] font-[550] tracking-[-0.072em] text-balance [@media(width<=46rem)]:text-[clamp(3.15rem,10vw,4.85rem)]"
              id="direction-title"
            >
              Homepage directions
            </h1>
            <p className="mb-[0.1rem] max-w-[34ch] text-[clamp(0.99rem,1.15vw,1.2rem)] leading-[1.45] text-[#494f47] [@media(width<=46rem)]:mt-[1.15rem] [@media(width<=46rem)]:max-w-[43ch]">
              Four homepage variations for RideNow Chandler. Explore each opening, then try the
              components that could shape the rest of the experience.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-[clamp(1rem,2vw,2.1rem)] [@media(width<=46rem)]:grid-cols-1 [@media(width<=46rem)]:gap-10">
            {Object.values(concepts).flatMap((concept) =>
              concept.variants.map((variant) => (
                <DirectionCover
                  key={`${concept.id}-${variant.id}`}
                  concept={concept}
                  variant={variant}
                />
              )),
            )}
          </div>
        </section>
        <ExperimentLibrary />
      </main>
    </div>
  );
}
