import chandlerLogo from '../../assets/ridenowchandler-logo.png';

export interface Inventory {
  all: string;
  canAm: string;
  sideBySides: string;
  maverickX3?: string;
  trail: string;
  street: string;
  water: string;
  seaDoo?: string;
}

export interface Dealer {
  shortName: string;
  placeName?: string;
  brandName: string;
  logo: string;
  location: string;
  searchUrl: string;
  testRide: string;
  financing?: string;
  inventory: Inventory;
  gear: string;
  service: string;
}

const origin = 'https://www.ridenowchandler.com';
const inventory = `${origin}/default.asp`;

export const chandler = {
  shortName: 'Chandler',
  placeName: 'Chandler, Arizona',
  brandName: 'RideNow Powersports',
  logo: chandlerLogo,
  location: 'RideNow Chandler AZ',
  searchUrl: inventory,
  testRide: `${origin}/schedule-a-test-ride--xsched_ride`,
  financing: `${origin}/--financing`,
  inventory: {
    canAm: `${inventory}?page=inventory&make=can-am&location=RideNow+Chandler+AZ`,
    all: `${inventory}?page=xallinventory&location=RideNow+Chandler+AZ`,
    sideBySides: `${origin}/utvs-for-sale--inventory?category=utility+vehicle&location=RideNow+Chandler+AZ`,
    maverickX3: `${inventory}?page=inventory&category=utility+vehicle&make=can-am&customSearch=Maverick+X3&location=RideNow+Chandler+AZ`,
    trail: `${origin}/utvs-for-sale--inventory?category=utility+vehicle&location=RideNow+Chandler+AZ`,
    street: `${inventory}?page=inventory&category=motorcycle+%2F+scooter&location=RideNow+Chandler+AZ`,
    water: `${origin}/pwcs-for-sale--inventory?category=personal+watercraft&location=RideNow+Chandler+AZ`,
    seaDoo: `${inventory}?page=inventory&category=personal+watercraft&make=sea-doo&location=RideNow+Chandler+AZ`,
  },
  gear: 'https://helmethouse.com/rideshop-max/d-3964/',
  service: `${origin}/repair-motorcycle-utv-atv-pwc-repair-arizona-near-phoenix--service`,
} satisfies Dealer;
