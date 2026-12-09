import { Icon } from '../Icons';
import { DealerBrand } from '../home/Shared';
import { chandler, type Dealer } from '../home/dealers';
import { SurveySheet } from './SurveySheet';
import { fullscreenRippleDefaults, type RippleSettings } from './rippleSettings';
import vehicleSmall from '../../assets/home/sonoran-maverick-768.webp';
import vehicleLarge from '../../assets/home/sonoran-maverick-1536.webp';
import field from '../../assets/studies/survey-sheet-field.webp';
import './survey-sheet.css';

export interface SonoranSheetProps extends Partial<RippleSettings> {
  dealer?: Dealer;
}

export function SonoranSheetStudy({
  dealer = chandler,
  rippleEllipticity = fullscreenRippleDefaults.rippleEllipticity,
  rippleTravel = fullscreenRippleDefaults.rippleTravel,
  rippleLiftHeight = fullscreenRippleDefaults.rippleLiftHeight,
  rippleSize = fullscreenRippleDefaults.rippleSize,
  rippleSettleTime = fullscreenRippleDefaults.rippleSettleTime,
  rippleFlickSensitivity = fullscreenRippleDefaults.rippleFlickSensitivity,
}: SonoranSheetProps) {
  return (
    <div className="sonoran-sheet-study">
      <header className="survey-masthead">
        <DealerBrand dealer={dealer} />
        <nav aria-label="Dealership">
          <a href={dealer.inventory.all}>Inventory</a>
          <a href={dealer.service}>Service</a>
        </nav>
      </header>
      <main>
        <SurveySheet
          className="survey-hero"
          texture={field}
          rippleEllipticity={rippleEllipticity}
          rippleTravel={rippleTravel}
          rippleLiftHeight={rippleLiftHeight}
          rippleSize={rippleSize}
          rippleSettleTime={rippleSettleTime}
          rippleFlickSensitivity={rippleFlickSensitivity}
        >
          <div className="survey-composition">
            <div className="survey-title-block">
              <h1>
                Sonoran
                <br />
                Survey
              </h1>
              <a className="survey-inventory" href={dealer.inventory.sideBySides}>
                Shop side-by-sides <Icon name="arrow" size={18} />
              </a>
            </div>
            <figure className="survey-vehicle">
              <img
                src={vehicleLarge}
                srcSet={`${vehicleSmall} 768w, ${vehicleLarge} 1536w`}
                sizes="(max-width: 44rem) 92vw, (min-width: 104rem) 58rem, 56vw"
                width="1536"
                height="802"
                fetchPriority="high"
                draggable="false"
                alt="Black Can-Am Maverick at a front three-quarter angle, with the front tire and suspension in view."
              />
              <figcaption>
                <a
                  className="survey-model-link"
                  aria-label="Explore the Can-Am Maverick R MAX"
                  href={`${dealer.inventory.sideBySides}&customSearch=Maverick+R+MAX`}
                >
                  Can-Am Maverick R MAX <Icon name="arrow" size={16} />
                </a>
              </figcaption>
            </figure>
          </div>
        </SurveySheet>
      </main>
    </div>
  );
}
