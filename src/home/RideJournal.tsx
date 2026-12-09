import type { HeroProps } from './Shared';
import ridePhoto from '../../assets/home/ride-journal.jpg';
import { cn } from '../lib/cn';
import { AskLink, InventoryLink } from './Shared';
import { chandler } from './dealers';

const riderQuestion = 'Could two of us ride this?';

export function FieldNote({ dealer = chandler, onAsk }: HeroProps) {
  return (
    <aside
      className="mt-5 border-t border-base-content/30 pt-3 font-sans text-base-content md:mt-0 md:pt-[0.875rem]"
      aria-label="Field note"
    >
      <span className="block text-xs font-bold tracking-[0.08em] uppercase">Field note</span>
      <AskLink
        variant="plain"
        className={cn(
          'group mt-3 min-h-11 items-start justify-start gap-3 p-0 text-start md:gap-4',
          '[&>svg]:h-9 [&>svg]:w-11 [&>svg]:shrink-0 [&>svg]:border-r [&>svg]:border-base-content/30 [&>svg]:pr-2',
        )}
        onClick={() => onAsk(riderQuestion)}
      >
        <span className="-mt-0.5 block font-editorial text-[clamp(1.25rem,4.8vw,1.7rem)] leading-[1.12] font-semibold tracking-tight italic md:text-[clamp(1.25rem,2.1vw,2rem)]">
          {riderQuestion}
        </span>
        <span className="mt-1 block text-base font-medium text-base-content/80 underline-offset-2 group-hover:underline">
          Ask {dealer.shortName}
        </span>
      </AskLink>
    </aside>
  );
}

export function RideJournalHero({ dealer = chandler, onAsk }: HeroProps) {
  return (
    <section className="bg-base-100 font-sans text-base-content" aria-label="Saturday in the dirt">
      <div className="mx-auto grid max-w-360 md:grid-cols-[1.12fr_1fr]">
        <img
          className={cn(
            'block aspect-[1.075] h-auto max-h-147.5 w-full min-w-0 object-cover object-[49%_58%]',
            'md:aspect-auto md:h-[clamp(32rem,44vw,42rem)] md:max-h-none',
          )}
          src={ridePhoto}
          alt="Two helmeted riders take a side-by-side down a cactus-lined desert trail."
          width="1536"
          height="1024"
          fetchPriority="high"
        />
        <div
          className={cn(
            'min-w-0 px-[clamp(1.3rem,6vw,2.75rem)] pt-[clamp(1.1rem,4vw,1.8rem)] pb-5.5',
            'md:flex md:flex-col md:justify-center md:gap-[clamp(2.8rem,5vw,5.3rem)]',
            'md:px-[clamp(1.75rem,5vw,5rem)] md:py-15',
          )}
        >
          <div>
            <h1
              className={cn(
                'mb-4.5 font-editorial text-[clamp(3.65rem,14.5vw,6.25rem)] leading-[.94] font-semibold tracking-[-.065em]',
                'md:mb-[clamp(1.5rem,2.4vw,2rem)] md:text-[clamp(3.6rem,7.15vw,7.2rem)]',
              )}
            >
              <span className="block">Saturday</span> <span className="block">in the dirt.</span>
            </h1>
            <InventoryLink href={dealer.inventory.sideBySides}>Explore side-by-sides</InventoryLink>
          </div>
          <FieldNote dealer={dealer} onAsk={onAsk} />
        </div>
      </div>
    </section>
  );
}