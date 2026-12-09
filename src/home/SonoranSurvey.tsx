import type { HeroProps } from './Shared';
import maverickSmall from '../../assets/home/sonoran-maverick-768.webp';
import maverickLarge from '../../assets/home/sonoran-maverick-1536.webp';
import { Icon } from '../components/Icons';
import { AskLink, InventoryLink } from './Shared';
import { TerrainMap } from './TerrainMap';
import { chandler } from './dealers';
import { cn } from '../lib/cn';

export function SonoranSurveyHero({ dealer = chandler, onAsk }: Partial<HeroProps>) {
  return (
    <section aria-label="Sonoran Survey">
      <TerrainMap
        className="font-sans text-base-content"
        canvasClassName={cn(
          'opacity-72 mask-intersect',
          '[mask-image:linear-gradient(105deg,transparent_8%,rgb(0_0_0/.18)_39%,black_87%),linear-gradient(0deg,transparent_3%,black_55%)]',
          'md:[mask-image:linear-gradient(90deg,transparent,black_80%),linear-gradient(0deg,transparent_3%,black_55%)]',
        )}
      >
        <div
          className={cn(
            'mx-auto max-w-384 px-[clamp(1.25rem,5vw,5rem)] pt-[clamp(2.5rem,7vw,4.5rem)] pb-6',
            'md:grid md:min-h-[clamp(33rem,43vw,44rem)] md:grid-cols-[37fr_63fr] md:items-center md:pt-[clamp(3.25rem,5vw,5.25rem)] md:pb-8',
          )}
        >
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.17em] uppercase">
              <span className="text-accent">
                <Icon name="pin" size={15} />
              </span>
              {dealer.placeName ?? dealer.shortName}
            </p>
            <h1 className="mt-5 mb-7 font-[Didot,'Bodoni_MT',Georgia,serif] text-[clamp(4.8rem,18vw,8rem)] leading-[0.84] font-normal tracking-[-0.064em] md:mt-6 md:mb-10 md:text-[clamp(5.25rem,8.9vw,8.75rem)]">
              Sonoran <span className="block">Survey</span>
            </h1>
            <InventoryLink
              href={dealer.inventory.sideBySides}
              className="rounded-sm border-neutral bg-neutral text-neutral-content shadow-none hover:border-base-content hover:bg-base-content"
            >
              Shop side-by-sides
            </InventoryLink>
          </div>
          <figure className="mt-[clamp(2.75rem,8vw,4.75rem)] md:mt-0 md:self-end">
            <img
              className="block h-auto w-full"
              src={maverickLarge}
              srcSet={`${maverickSmall} 768w, ${maverickLarge} 1536w`}
              sizes="(min-width: 96rem) 55rem, (min-width: 48rem) 58vw, 93vw"
              width="1536"
              height="802"
              fetchPriority="high"
              alt="Low front three-quarter view of a black four-seat Can-Am Maverick, with the near front tire and coil spring in the foreground."
            />
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-5 border-t border-[#c5c5b8] pt-1 text-sm leading-[inherit] font-semibold md:ml-[8%]">
              <span>Can-Am Maverick R MAX</span>
              {onAsk && (
                <AskLink
                  variant="plain"
                  className="text-sm font-medium underline decoration-base-content/40 underline-offset-4 hover:decoration-current"
                  onClick={() => onAsk('Could I see the Can-Am Maverick R MAX at your store?')}
                >
                  Ask about this model
                </AskLink>
              )}
            </figcaption>
          </figure>
        </div>
      </TerrainMap>
    </section>
  );
}
