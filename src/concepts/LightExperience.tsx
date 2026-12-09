import { useId, useState } from 'react';
import type { LightVariant } from './directions';
import vehicleSmall from '../../assets/home/sonoran-maverick-768.webp';
import vehicleLarge from '../../assets/home/sonoran-maverick-1536.webp';
import field from '../../assets/studies/survey-sheet-field.webp';
import { Icon } from '../components/Icons';
import { chandler } from '../home/dealers';
import { DealerBrand } from '../home/Shared';
import { SurveySheet } from '../studies/SurveySheet';
import { RestingPaper } from '../studies/RestingSheetStudy';
import { fullscreenRippleDefaults } from '../studies/rippleSettings';
import './light-experience.css';

const vehicleTypes = [
  ['all', 'All vehicles'],
  ['sideBySides', 'Side-by-sides'],
  ['street', 'Motorcycles'],
  ['water', 'Watercraft'],
] as const satisfies ReadonlyArray<readonly [keyof typeof chandler.inventory, string]>;

type VehicleType = (typeof vehicleTypes)[number][0];

function InventoryFinder({ titleId }: { titleId: string }) {
  const [type, setType] = useState<VehicleType>('all');
  const selectId = useId();
  return (
    <div className="light-finder">
      <h1 id={titleId}>
        Find your
        <br />
        next ride.
      </h1>
      <p>Explore the lineup in Chandler, Arizona.</p>
      <div className="light-finder__actions">
        <label className="light-finder__field" htmlFor={selectId}>
          <span>Vehicle type</span>
          <select
            id={selectId}
            value={type}
            onChange={(event) => {
              const option = vehicleTypes[event.currentTarget.selectedIndex];
              if (option) setType(option[0]);
            }}
          >
            {vehicleTypes.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <Icon name="down" size={15} />
        </label>
        <a className="light-finder__shop" href={chandler.inventory[type]}>
          Shop inventory <Icon name="arrow" size={17} />
        </a>
      </div>
    </div>
  );
}

function FeaturedModel({ surface }: { surface: boolean }) {
  const href = `${chandler.inventory.sideBySides}&customSearch=Maverick+R+MAX`;
  return (
    <figure className={surface ? 'light-model light-model--compact' : 'light-model'}>
      <img
        className="light-model__image"
        src={vehicleSmall}
        srcSet={surface ? undefined : `${vehicleSmall} 768w, ${vehicleLarge} 1536w`}
        sizes={surface ? undefined : '(min-width: 104rem) 57rem, (min-width: 48rem) 54vw, 88vw'}
        width="1536"
        height="802"
        fetchPriority="high"
        draggable="false"
        alt={surface ? '' : 'Black Can-Am Maverick R MAX side-by-side viewed from its front left.'}
      />
      <figcaption>
        <a href={href} aria-label="Explore the Can-Am Maverick R MAX">
          Can-Am Maverick R MAX <Icon name="arrow" size={16} />
        </a>
      </figcaption>
    </figure>
  );
}

export default function LightExperience({ variant = 'fullscreen' }: { variant?: LightVariant }) {
  const surface = variant === 'surface';
  const titleId = useId();
  return (
    <div className="light-experience">
      <header className="light-dealer">
        <div className="light-dealer__inner">
          <DealerBrand dealer={chandler} />
          <nav aria-label="Dealership">
            <a href={chandler.service}>Parts &amp; service</a>
            <a href={chandler.financing}>Financing</a>
          </nav>
        </div>
      </header>
      <main
        className={`light-stage light-stage--${surface ? 'surface' : 'fullscreen'}`}
        aria-labelledby={titleId}
      >
        <div className="light-cartography">
          {surface ? (
            <RestingPaper />
          ) : (
            // Use the same tuned map as the fullscreen study.
            // eslint-disable-next-line react/jsx-props-no-spreading
            <SurveySheet texture={field} {...fullscreenRippleDefaults} />
          )}
        </div>
        <div className="light-stage__content">
          <InventoryFinder titleId={titleId} />
          <FeaturedModel surface={surface} />
        </div>
      </main>
    </div>
  );
}
