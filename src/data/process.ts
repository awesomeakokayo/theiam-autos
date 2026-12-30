export type BuyingStep = {
  number: string;
  title: string;
  copy: string;
};

export const buyingSteps: BuyingStep[] = [
{
    number: "01",
    title: "Find your car",
    copy: "Browse stock in Ibadan, or ask Akintunde to source one.",
  },
{
    number: "02",
    title: "Talk it through",
    copy: "Ask questions, request a walkaround, book an inspection.",
  },
{
    number: "03",
    title: "Reserve in writing",
    copy: "Agree the car and price. Payment details come directly from Akintunde.",
  },
{
    number: "04",
    title: "Follow every step",
    copy: "Your tracking page shows what is done and what is next.",
  },
{
    number: "05",
    title: "Take delivery",
    copy: "Collect in Ibadan, or arrange handover at your door.",
  },
];

export type TrackingState = "done" | "current" | "upcoming";

export type TrackingStep = {
  label: string;
  date: string;
  state: TrackingState;
  note: string;
};

export type DemoOrder = {
  id: string;
  car: string;
  carSlug: string;
  carImage: string;
  status: string;
  placed: string;
  route: string;
  steps: TrackingStep[];
};

export const demoOrder: DemoOrder = {
  id: "IAM-00241",
  car: "2022 Mercedes-Benz GLE 450",
  carSlug: "2022-mercedes-benz-gle-450",
  carImage: "/images/cars/gle-450-front-night.jpg",
  status: "In progress",
  placed: "22 Dec 2026",
  route: "UK → NG · Ibadan",
  steps: [
    {
      label: "Reservation confirmed",
      date: "22 Dec 2026",
      state: "done",
      note: "Vehicle reserved at the agreed price.",
    },
    {
      label: "Payment verified",
      date: "23 Dec 2026",
      state: "done",
      note: "Transfer checked and confirmed.",
    },
    {
      label: "Documentation & verification",
      date: "In progress",
      state: "current",
      note: "Papers being prepared for handover.",
    },
    {
      label: "Vehicle preparation",
      date: "Upcoming",
      state: "upcoming",
      note: "Final checks, cleaning and handover prep.",
    },
    {
      label: "Handover or delivery",
      date: "Upcoming",
      state: "upcoming",
      note: "Collection or delivery window agreed.",
    },
  ],
};
