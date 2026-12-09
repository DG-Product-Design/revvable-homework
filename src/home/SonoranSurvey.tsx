import type { HeroProps } from './Shared';
import maverickSmall from '../../assets/home/sonoran-maverick-768.webp';
import maverickLarge from '../../assets/home/sonoran-maverick-1536.webp';
import { Icon } from '../Icons';
import { AskLink, InventoryLink } from './Shared';
import { TerrainMap } from './TerrainMap';
import { chandler } from './dealers';
import './sonoranSurvey.css';

export function SonoranSurveyHero({ dealer = chandler, onAsk }: Partial<HeroProps>) {
  return (
    <section aria-label="Sonoran Survey">
      <TerrainMap className="sonoran-survey font-sans text-base-content">
        <div className="sonoran-spread">
          <div className="sonoran-copy">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[.17em] uppercase">
              <span className="text-accent"><Icon name="pin" size={15}/></span>
              {dealer.placeName ?? dealer.shortName}
            </p>
            <h1 className="sonoran-title">Sonoran <span className="block">Survey</span></h1>
            <InventoryLink href={dealer.inventory.sideBySides}
              className="rounded-sm border-neutral bg-neutral text-neutral-content shadow-none hover:border-base-content hover:bg-base-content">
              Shop side-by-sides
            </InventoryLink>
          </div>
          <figure className="sonoran-vehicle">
            <img src={maverickLarge} srcSet={`${maverickSmall} 768w, ${maverickLarge} 1536w`}
              sizes="(min-width: 96rem) 55rem, (min-width: 48rem) 58vw, 93vw"
              width="1536" height="802" fetchPriority="high"
              alt="Low front three-quarter view of a black four-seat Can-Am Maverick, with the near front tire and coil spring in the foreground." />
            <figcaption className="sonoran-caption">
              <span>Can-Am Maverick R MAX</span>
              {onAsk && <AskLink variant="plain" className="text-sm font-medium underline decoration-base-content/40 underline-offset-4 hover:decoration-current"
                onClick={() => onAsk('Could I see the Can-Am Maverick R MAX at your store?')}>
                Ask about this model
              </AskLink>}
            </figcaption>
          </figure>
        </div>
      </TerrainMap>
    </section>
  );
}
