import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import { Icon } from '../components/Icons';
import { DealerBrand } from '../home/Shared';
import { chandler, type Dealer } from '../home/dealers';
import { SurveySheet } from './SurveySheet';
import { fullscreenRippleDefaults, type RippleSettings } from './rippleSettings';
import vehicleSmall from '../../assets/home/sonoran-maverick-768.webp';
import vehicleLarge from '../../assets/home/sonoran-maverick-1536.webp';
import field from '../../assets/studies/survey-sheet-field.webp';

export interface SonoranSheetProps extends Partial<RippleSettings> {
  dealer?: Dealer;
  fillContainer?: boolean;
}

interface SheetStudyFrameProps {
  dealer: Dealer;
  children: ReactNode;
  fillContainer?: boolean;
}

const sheetNavLink =
  'inline-flex min-h-11 items-center text-[0.88rem] font-semibold text-inherit no-underline hover:underline hover:underline-offset-1 [@media(max-width:30rem)]:text-[0.78rem]';

export function SheetStudyFrame({ dealer, children, fillContainer = false }: SheetStudyFrameProps) {
  return (
    <div
      className={cn(
        'min-h-svh bg-[#faf9f3] font-sans text-[#242c25] [--sheet-gutter:clamp(1.25rem,5.2vw,6.5rem)] [--masthead-height:clamp(3.75rem,5.7vw,5.5rem)]',
        fillContainer && 'flex min-h-0 flex-1 flex-col',
      )}
    >
      <header className="flex min-h-(--masthead-height) items-center justify-between gap-6 border-b border-[#d9d9ce] px-(--sheet-gutter) py-[0.6rem] [@media(22rem<width<=30rem)]:gap-3 [@media(max-width:22rem)]:gap-[0.45rem] [@media(max-width:22rem)]:px-[0.55rem]">
        <DealerBrand dealer={dealer} />
        <nav
          aria-label="Dealership"
          className="flex gap-[clamp(.9rem,2.4vw,2.5rem)] [@media(22rem<width<=30rem)]:gap-3 [@media(max-width:22rem)]:gap-[0.45rem]"
        >
          <a className={sheetNavLink} href={dealer.inventory.all}>
            Inventory
          </a>
          <a className={sheetNavLink} href={dealer.service}>
            Service
          </a>
        </nav>
      </header>
      <main className={fillContainer ? 'flex min-h-0 flex-1 flex-col' : undefined}>{children}</main>
    </div>
  );
}

export function SheetInventoryLink({ dealer }: { dealer: Dealer }) {
  return (
    <a
      className="pointer-events-auto inline-flex min-h-[46px] items-center gap-[1.05rem] rounded-[3px] bg-[#a44024] px-[1.2rem] py-[0.85rem] text-[clamp(.86rem,1.05vw,1.04rem)] leading-none font-[650] text-white no-underline hover:bg-[#80331e]"
      href={dealer.inventory.sideBySides}
    >
      Shop side-by-sides <Icon name="arrow" size={18} />
    </a>
  );
}

export function SonoranSheetStudy({
  dealer = chandler,
  fillContainer = false,
  rippleEllipticity = fullscreenRippleDefaults.rippleEllipticity,
  rippleTravel = fullscreenRippleDefaults.rippleTravel,
  rippleLiftHeight = fullscreenRippleDefaults.rippleLiftHeight,
  rippleSize = fullscreenRippleDefaults.rippleSize,
  rippleSettleTime = fullscreenRippleDefaults.rippleSettleTime,
  rippleFlickSensitivity = fullscreenRippleDefaults.rippleFlickSensitivity,
}: SonoranSheetProps) {
  return (
    <SheetStudyFrame dealer={dealer} fillContainer={fillContainer}>
      <SurveySheet
        className={cn(
          'grid content-center bg-[#f2efe2] [@media(max-width:44rem)]:[--sheet-position:54%_50%]',
          fillContainer
            ? 'min-h-auto flex-1'
            : 'min-h-[max(32rem,calc(100svh-var(--masthead-height)))] [@media(max-width:44rem)]:min-h-[calc(100svh-var(--masthead-height))]',
        )}
        mediaClassName="after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_65%_58%_at_10%_51%,rgb(251_249_240/.65),rgb(251_249_240/.35)_43%,transparent_88%)] [@media(max-width:44rem)]:after:bg-[radial-gradient(ellipse_100%_46%_at_18%_29%,rgb(251_249_240/.62),transparent_95%)]"
        texture={field}
        rippleEllipticity={rippleEllipticity}
        rippleTravel={rippleTravel}
        rippleLiftHeight={rippleLiftHeight}
        rippleSize={rippleSize}
        rippleSettleTime={rippleSettleTime}
        rippleFlickSensitivity={rippleFlickSensitivity}
      >
        <div className="mx-auto grid w-full max-w-[112rem] grid-cols-[minmax(0,36fr)_minmax(0,64fr)] items-center gap-[clamp(.75rem,2vw,2.25rem)] px-(--sheet-gutter) py-[clamp(3.5rem,7vw,6.5rem)] [@media(max-width:44rem)]:grid-cols-1 [@media(max-width:44rem)]:gap-[clamp(2rem,5svh,3rem)] [@media(max-width:44rem)]:py-[clamp(2.25rem,6.5svh,4.5rem)]">
          <div>
            <h1 className="mb-[clamp(1.5rem,2.8vw,3rem)] -ml-[0.055em] font-spectral text-[clamp(4rem,8.8vw,10rem)] leading-[0.82] font-normal tracking-[-0.078em] [@media(max-width:44rem)]:text-[clamp(4.8rem,14.8vw,6.5rem)]">
              Sonoran
              <br />
              Survey
            </h1>
            <SheetInventoryLink dealer={dealer} />
          </div>
          <figure className="group relative m-0 min-w-0 [@media(max-width:44rem)]:w-[min(100%,34rem)] [@media(max-width:44rem)]:justify-self-end">
            <img
              className="block h-auto w-full select-none"
              src={vehicleLarge}
              srcSet={`${vehicleSmall} 768w, ${vehicleLarge} 1536w`}
              sizes="(max-width: 44rem) 92vw, (min-width: 104rem) 58rem, 56vw"
              width="1536"
              height="802"
              fetchPriority="high"
              draggable="false"
              alt="Black Can-Am Maverick at a front three-quarter angle, with the front tire and suspension in view."
            />
            <figcaption className="mt-[0.45rem] flex justify-end [@media(max-width:44rem)]:mt-0">
              <a
                className="inline-flex min-h-11 items-center gap-[0.65rem] text-[0.86rem] font-[650] underline decoration-[#242c25]/38 underline-offset-[0.22em] [text-shadow:0_0_3px_#fbf9ed,0_0_7px_#fbf9ed] after:absolute after:inset-0 group-hover:decoration-current"
                aria-label="Explore the Can-Am Maverick R MAX"
                href={`${dealer.inventory.sideBySides}&customSearch=Maverick+R+MAX`}
              >
                Can-Am Maverick R MAX <Icon name="arrow" size={16} />
              </a>
            </figcaption>
          </figure>
        </div>
      </SurveySheet>
    </SheetStudyFrame>
  );
}