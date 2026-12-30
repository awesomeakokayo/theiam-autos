import { whatsappLink } from "./site";

export type OriginCode = "UK" | "CN" | "NG";
export type Fulfillment = "in_stock" | "sourced";
export type BodyType = "SUV" | "Pickup" | "Sedan";
export type CollectionKey =
  | "in-stock"
  | "china-sourcing"
  | "uk-used"
  | "nigerian-used";

export type CarImage = {
  src: string;
  alt: string;
  position?: string;
};

export type ProvenanceStop = {
  place: string;
  note: string;
};

export type Car = {
  slug: string;
  stockNo: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  price: number;
  pricePrefix?: string;
  priceNote?: string;
  origin: OriginCode;
  originLabel: string;
  condition: "UK Used" | "Nigerian Used" | "Brand New";
  fulfillment: Fulfillment;
  body: BodyType;
  transmission: string;
  fuel: string;
  engine: string;
  drive: string;
  mileage: string;
  exterior: string;
  interior: string;
  seats: number;
  tagline: string;
  description: string[];
  features: string[];
  images: CarImage[];
  createdAt: string;
  collections: CollectionKey[];
  arrivalOrder?: number;
  provenance: ProvenanceStop[];
};

export const collectionOptions: {
  key: "all" | CollectionKey;
  label: string;
  shortLabel: string;
}[] = [
  { key: "all", label: "All vehicles", shortLabel: "All" },
  { key: "in-stock", label: "In stock in Ibadan", shortLabel: "In stock" },
  { key: "china-sourcing", label: "Sourced from China", shortLabel: "China sourcing" },
  { key: "uk-used", label: "UK used", shortLabel: "UK used" },
  { key: "nigerian-used", label: "Nigerian used", shortLabel: "Nigerian used" },
];

export const collectionCopy: Record<
  string,
  { title: string; intro: string }
> = {
  all: {
    title: "The collection",
    intro:
      "In Ibadan today, and on order from China. Every listing shows its origin, condition and route.",
  },
  "in-stock": {
    title: "In stock in Ibadan",
    intro:
      "In Nigeria now. Book an inspection in Ibadan, then decide.",
  },
  "china-sourcing": {
    title: "Sourced from China",
    intro:
      "Built to your brief, quoted in writing, delivered to your door. Not in Nigeria before arrival, so there is no local inspection.",
  },
  "uk-used": {
    title: "UK used",
    intro:
      "Clean UK-used cars, landed and ready to inspect in Ibadan.",
  },
  "nigerian-used": {
    title: "Nigerian used",
    intro:
      "Locally owned cars, clearly described, ready to see in person.",
  },
};

export const cars: Car[] = [
  {
    slug: "2022-mercedes-benz-gle-450",
    stockNo: "IAM-0042",
    year: 2022,
    make: "Mercedes-Benz",
    model: "GLE 450",
    trim: "4MATIC",
    price: 58_500_000,
    origin: "UK",
    originLabel: "UK Used",
    condition: "UK Used",
    fulfillment: "in_stock",
    body: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    engine: "3.0L I6 turbo",
    drive: "4MATIC AWD",
    mileage: "28,400 km",
    exterior: "Polar White",
    interior: "Black leather",
    seats: 5,
    tagline:
      "Polar white. Black leather. Presence, with the paperwork to match.",
    description: [
      "A calm cabin and effortless straight-six pace. UK used, landed and ready to inspect in Ibadan.",
      "Ask Akintunde for the walkaround video, service history and paperwork.",
    ],
    features: [
  "Panoramic glass roof",
  "Burmester sound",
  "360° camera",
  "Heated front seats",
  "Adaptive air suspension",
  "20-inch alloy wheels"
],
    images: [
      {
        src: "/images/cars/gle-450-front-night.jpg",
        alt: "White Mercedes-Benz GLE 450 photographed at night, front view",
        position: "center 42%",
      },
      {
        src: "/images/cars/interior-mercedes-wheel.jpg",
        alt: "Mercedes-Benz cockpit with leather steering wheel and digital display",
      },
      {
        src: "/images/cars/interior-mercedes-dash.jpg",
        alt: "Mercedes-Benz dashboard and widescreen display",
      },
      {
        src: "/images/cars/interior-black-seats.jpg",
        alt: "Black leather seats and centre console",
      },
    ],
    createdAt: "2026-12-22",
    collections: ["in-stock", "uk-used"],
    arrivalOrder: 1,
    provenance: [
      { place: "United Kingdom", note: "Sourced UK used" },
      { place: "Nigeria", note: "Landed and cleared" },
      { place: "Ibadan", note: "Ready to inspect" },
    ],
  },
  {
    slug: "2024-exeed-txl",
    stockNo: "IAM-0048",
    year: 2024,
    make: "Exeed",
    model: "TXL",
    trim: "Flagship",
    price: 29_500_000,
    pricePrefix: "From",
    priceNote:
      "Indicative landed cost. Final quote confirmed in writing before payment.",
    origin: "CN",
    originLabel: "Chinese Import",
    condition: "Brand New",
    fulfillment: "sourced",
    body: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    engine: "2.0L turbo",
    drive: "All-wheel drive",
    mileage: "0 km",
    exterior: "Titan Grey",
    interior: "Black leather",
    seats: 5,
    tagline:
      "Space, tech and a calm ride — sourced in China, handed over at your door.",
    description: [
      "A roomy new-generation SUV with strong turbo drive and a long equipment list.",
      "Sourced from China to order. Not in Nigeria before arrival, so no local inspection — instead you get a written quote, supplier photos and tracking to your door.",
    ],
    features: [
  "Panoramic sunroof",
  "Leather upholstery",
  "Dual widescreen displays",
  "360° camera",
  "Wireless charging",
  "Power tailgate"
],
    images: [
      {
        src: "/images/cars/exeed-txl-rear.jpg",
        alt: "Grey Exeed TXL SUV, rear three-quarter view",
        position: "center 55%",
      },
      {
        src: "/images/cars/interior-stitch.jpg",
        alt: "Black leather seats with contrast stitching",
      },
      {
        src: "/images/cars/interior-black-seats.jpg",
        alt: "Black leather cabin and centre console",
      },
    ],
    createdAt: "2026-12-27",
    collections: ["china-sourcing"],
    arrivalOrder: 2,
    provenance: [
      { place: "China", note: "Sourced to your brief" },
      { place: "In transit", note: "Shipping and clearing updates" },
      { place: "Your doorstep", note: "Handed over at your door" },
    ],
  },
  {
    slug: "2019-lexus-rx-350",
    stockNo: "IAM-0039",
    year: 2019,
    make: "Lexus",
    model: "RX 350",
    trim: "F Sport",
    price: 26_500_000,
    origin: "NG",
    originLabel: "Nigerian Used",
    condition: "Nigerian Used",
    fulfillment: "in_stock",
    body: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    engine: "3.5L V6",
    drive: "All-wheel drive",
    mileage: "96,000 km",
    exterior: "Matador Red",
    interior: "Black leather",
    seats: 5,
    tagline:
      "Matador red over black leather. A sorted RX for Ibadan evenings.",
    description: [
      "Smooth V6, plush cabin, F Sport edge. Nigerian used — inspect it in Ibadan before you commit.",
    ],
    features: [
  "F Sport styling",
  "Leather seats",
  "Premium audio",
  "Power tailgate",
  "Blind spot monitoring",
  "Reversing camera"
],
    images: [
      {
        src: "/images/cars/lexus-rx-350-night.jpg",
        alt: "Red Lexus RX 350 at night in an urban setting",
        position: "center 55%",
      },
      {
        src: "/images/cars/interior-cockpit.jpg",
        alt: "Black leather cockpit with digital instrument cluster",
      },
    ],
    createdAt: "2026-12-18",
    collections: ["in-stock", "nigerian-used"],
    arrivalOrder: 3,
    provenance: [
      { place: "Nigeria", note: "Previously owned and used in Nigeria" },
      { place: "Ibadan", note: "Ready to inspect" },
    ],
  },
  {
    slug: "2021-toyota-land-cruiser-prado",
    stockNo: "IAM-0036",
    year: 2021,
    make: "Toyota",
    model: "Land Cruiser",
    trim: "Prado VX-L",
    price: 54_000_000,
    origin: "UK",
    originLabel: "UK Used",
    condition: "UK Used",
    fulfillment: "in_stock",
    body: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    engine: "2.8L turbo diesel",
    drive: "Four-wheel drive",
    mileage: "62,000 km",
    exterior: "Bronze mica",
    interior: "Black leather",
    seats: 7,
    tagline:
      "Bronze over black leather. The quiet heavyweight for roads that misbehave.",
    description: [
      "Seven seats, VX-L torque and the durability to match long Nigerian roads.",
      "UK used, landed and ready to inspect in Ibadan. Review the service file and paperwork with Akintunde.",
    ],
    features: [
  "Seven seats",
  "Leather upholstery",
  "Four-wheel drive",
  "Reverse camera",
  "Roof rails",
  "18-inch alloy wheels"
],
    images: [
      {
        src: "/images/cars/prado-fog.jpg",
        alt: "Toyota Land Cruiser Prado parked in a misty forest",
        position: "center 58%",
      },
      {
        src: "/images/cars/prado-forest.jpg",
        alt: "Toyota Land Cruiser Prado side profile among tall trees",
        position: "center 58%",
      },
    ],
    createdAt: "2026-12-15",
    collections: ["in-stock", "uk-used"],
    arrivalOrder: 4,
    provenance: [
      { place: "United Kingdom", note: "Sourced UK used" },
      { place: "Nigeria", note: "Landed and cleared" },
      { place: "Ibadan", note: "Ready to inspect" },
    ],
  },
  {
    slug: "2024-jac-js6",
    stockNo: "IAM-0047",
    year: 2024,
    make: "JAC",
    model: "JS6",
    trim: "Luxury",
    price: 24_900_000,
    pricePrefix: "From",
    priceNote:
      "Indicative landed cost. Final quote confirmed in writing before payment.",
    origin: "CN",
    originLabel: "Chinese Import",
    condition: "Brand New",
    fulfillment: "sourced",
    body: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    engine: "1.5L turbo",
    drive: "Front-wheel drive",
    mileage: "0 km",
    exterior: "Pearl White",
    interior: "Black leather",
    seats: 5,
    tagline:
      "A bold mid-size SUV, sourced from China to your spec, delivered to your door.",
    description: [
      "Efficient turbo engine, long equipment list, sensible money.",
      "Sourced from China to order. You get a written landed-cost quote, supplier photos and tracking to handover.",
    ],
    features: [
  "Leather seats",
  "10.25-inch touchscreen",
  "Reversing camera",
  "Push-button start",
  "Dual-zone climate",
  "LED headlights"
],
    images: [
      {
        src: "/images/cars/jac-js6-front.jpg",
        alt: "White JAC JS6 SUV on display at a motor show",
        position: "center 45%",
      },
      {
        src: "/images/cars/interior-white-leather.jpg",
        alt: "Light leather seats and modern cockpit",
      },
      {
        src: "/images/cars/interior-tech.jpg",
        alt: "Modern dashboard with digital displays",
      },
    ],
    createdAt: "2026-12-24",
    collections: ["china-sourcing"],
    provenance: [
      { place: "China", note: "Sourced to your brief" },
      { place: "In transit", note: "Shipping and clearing updates" },
      { place: "Your doorstep", note: "Handed over at your door" },
    ],
  },
  {
    slug: "2018-toyota-hilux-adventure",
    stockNo: "IAM-0031",
    year: 2018,
    make: "Toyota",
    model: "Hilux",
    trim: "Adventure",
    price: 22_500_000,
    origin: "NG",
    originLabel: "Nigerian Used",
    condition: "Nigerian Used",
    fulfillment: "in_stock",
    body: "Pickup",
    transmission: "Automatic",
    fuel: "Diesel",
    engine: "2.8L turbo diesel",
    drive: "Four-wheel drive",
    mileage: "118,000 km",
    exterior: "Attitude Black",
    interior: "Black leather",
    seats: 5,
    tagline:
      "Black over black, built to work and clean up for the weekend.",
    description: [
      "A Nigerian-used Adventure with four-wheel drive and the durability the Hilux is known for. Inspect it in Ibadan.",
    ],
    features: [
  "Double cab",
  "Four-wheel drive",
  "Leather seats",
  "Touchscreen infotainment",
  "Reverse camera",
  "All-terrain tyres"
],
    images: [
      {
        src: "/images/cars/hilux-side.jpg",
        alt: "Black Toyota Hilux double cab pickup, side view",
        position: "center 55%",
      },
      {
        src: "/images/cars/hilux-front-sunset.jpg",
        alt: "Toyota Hilux front end at sunset",
        position: "center 55%",
      },
      {
        src: "/images/cars/hilux-front-hill.jpg",
        alt: "Toyota Hilux parked on a hillside",
        position: "center 60%",
      },
    ],
    createdAt: "2026-12-11",
    collections: ["in-stock", "nigerian-used"],
    provenance: [
      { place: "Nigeria", note: "Previously owned and used in Nigeria" },
      { place: "Ibadan", note: "Ready to inspect" },
    ],
  },
  {
    slug: "2016-toyota-corolla",
    stockNo: "IAM-0028",
    year: 2016,
    make: "Toyota",
    model: "Corolla",
    trim: "LE",
    price: 9_800_000,
    origin: "NG",
    originLabel: "Nigerian Used",
    condition: "Nigerian Used",
    fulfillment: "in_stock",
    body: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    engine: "1.8L",
    drive: "Front-wheel drive",
    mileage: "148,000 km",
    exterior: "Super White",
    interior: "Ash fabric",
    seats: 5,
    tagline:
      "Honest, well kept, easy to run. The daily driver, sorted.",
    description: [
      "Tidy, reliable and easy to own, with room left for the rest of life. Inspect it in Ibadan with your mechanic.",
    ],
    features: [
  "Automatic transmission",
  "Air conditioning",
  "Bluetooth audio",
  "Reversing camera",
  "Alloy wheels",
  "Central locking"
],
    images: [
      {
        src: "/images/cars/corolla-white.jpg",
        alt: "White Toyota Corolla sedan parked near the coast",
        position: "center 60%",
      },
    ],
    createdAt: "2026-12-08",
    collections: ["in-stock", "nigerian-used"],
    provenance: [
      { place: "Nigeria", note: "Previously owned and used in Nigeria" },
      { place: "Ibadan", note: "Ready to inspect" },
    ],
  },
];

export const carBySlug = (slug: string) => cars.find((car) => car.slug === slug);

export const arrivalCars = [...cars]
  .filter((car) => car.arrivalOrder !== undefined)
  .sort((a, b) => (a.arrivalOrder ?? 0) - (b.arrivalOrder ?? 0));

export const newestCars = [...cars].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
);

export function carHref(car: Car) {
  return `/inventory/${car.slug}`;
}

export function carTitle(car: Car) {
  return `${car.year} ${car.make} ${car.model}${car.trim ? ` ${car.trim}` : ""}`;
}

export function formatNaira(value: number) {
  return `₦${value.toLocaleString("en-US")}`;
}

export function priceLabel(car: Car) {
  return `${car.pricePrefix ? `${car.pricePrefix} ` : ""}${formatNaira(car.price)}`;
}

export function originStamp(car: Car) {
  if (car.origin === "CN") return "CN → NG";
  if (car.origin === "UK") return "UK → NG";
  return "NG";
}

export function statusLabel(car: Car) {
  return car.fulfillment === "in_stock"
    ? "In stock · Ibadan"
    : "Sourced from China · To order";
}

export function priceNoteLabel(car: Car) {
  if (car.pricePrefix === "From") return "Indicative landed cost";
  return "Asking price";
}

export function waCarLink(car: Car) {
  return whatsappLink(
    `Hello Akintunde, I'm interested in the ${carTitle(car)} (${car.stockNo}) listed at ${priceLabel(car)} on TheIAM Autos. Is it still available?`,
  );
}

export function waSourcingLink(car?: Car) {
  if (car) {
    return whatsappLink(
      `Hello Akintunde, I'd like a sourcing quote for the ${carTitle(car)} (${car.stockNo}) from China. Here is what I need:`,
    );
  }
  return whatsappLink(
    "Hello Akintunde, I'd like TheIAM Autos to source a vehicle for me from China. Here is what I'm looking for:",
  );
}

