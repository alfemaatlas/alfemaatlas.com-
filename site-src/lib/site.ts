export const company = {
  name: "Alfema Atlas Ltd",
  registeredName: "ALFEMA ATLAS LTD",
  number: "17283287",
  registeredIn: "England and Wales",
  office: "108 Sawmill Court, 3 Murray Street, Manchester, M4 6LQ",
  email: "support@alfemaatlas.com",
  phones: [
    { label: "07450 607250", href: "tel:+447450607250" },
    { label: "07481 464570", href: "tel:+447481464570" },
  ],
  tmsUrl: "/tms",
};

export const nav = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Same-day courier", href: "/services#same-day", note: "One dedicated van, straight to the destination" },
      { label: "Planned and multi-drop", href: "/services#planned", note: "Booked windows and several drops on one route" },
      { label: "Contract and overflow", href: "/services#contract", note: "Regular routes and extra van capacity" },
      { label: "Our vans", href: "/services#vans", note: "Five sizes, from a small van to an LWB" },
    ],
  },
  { label: "For business", href: "/business" },
  { label: "Driver jobs", href: "/careers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type VanId = "small" | "midi" | "swb" | "mwb" | "lwb";

export const vans: {
  id: VanId;
  name: string;
  short: string;
  examples: string;
  length: string;
  lengthM: number;
  payload: string;
  goodFor: string;
  rate: number;
  image: string;
  alt: string;
}[] = [
  {
    id: "small",
    name: "Small van",
    short: "Small",
    examples: "Citroën Berlingo, VW Caddy",
    length: "about 1.8 m",
    lengthM: 1.8,
    payload: "up to about 600 kg",
    goodFor: "Parcels, boxes, small urgent consignments",
    rate: 0.99,
    image: "/images/van-small.jpg",
    alt: "Studio photograph of a compact navy small commercial delivery van",
  },
  {
    id: "midi",
    name: "Midi van",
    short: "Midi",
    examples: "Caddy Maxi, Berlingo XL",
    length: "about 2.2 m",
    lengthM: 2.2,
    payload: "up to about 750 kg",
    goodFor: "Larger boxes, a few small pallets",
    rate: 1.0,
    image: "/images/van-midi.jpg",
    alt: "Studio photograph of an extended-length navy midi commercial delivery van",
  },
  {
    id: "swb",
    name: "SWB van",
    short: "SWB",
    examples: "Transit Custom SWB, Vivaro",
    length: "about 2.5 m",
    lengthM: 2.5,
    payload: "up to about 1,000 kg",
    goodFor: "Mixed loads, 1 to 2 pallets",
    rate: 1.05,
    image: "/images/van-swb.jpg",
    alt: "Studio photograph of a short-wheelbase navy medium panel delivery van",
  },
  {
    id: "mwb",
    name: "MWB van",
    short: "MWB",
    examples: "Transit or Sprinter MWB",
    length: "about 3.0 to 3.4 m",
    lengthM: 3.2,
    payload: "up to about 1,200 kg",
    goodFor: "Furniture, 2 to 3 pallets, multi-drop",
    rate: 1.1,
    image: "/images/van-mwb.jpg",
    alt: "Studio photograph of a medium-wheelbase high-roof navy delivery van",
  },
  {
    id: "lwb",
    name: "LWB van",
    short: "LWB",
    examples: "Sprinter or Crafter LWB",
    length: "up to about 4.0 m",
    lengthM: 4.0,
    payload: "up to about 1,200 kg",
    goodFor: "Long items, 3 to 4 pallets, full loads",
    rate: 1.15,
    image: "/images/van-lwb.jpg",
    alt: "Studio photograph of a long-wheelbase high-roof navy large delivery van",
  },
];

export const MIN_CHARGE = 50;
export const EXTRA_DROP = 20;

export function guidePrice(miles: number, vanId: VanId, drops: number) {
  const van = vans.find((v) => v.id === vanId) ?? vans[0];
  if (!Number.isFinite(miles) || miles < 1 || miles > 1500 || !Number.isInteger(drops) || drops < 0 || drops > 20) {
    return { ok: false as const, van };
  }
  const transport = Math.max(MIN_CHARGE, miles * van.rate);
  const total = Math.ceil((transport + drops * EXTRA_DROP) / 5) * 5;
  return { ok: true as const, van, transport, total };
}

export const money = (n: number) => n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });

export const services = [
  {
    id: "same-day",
    name: "Same-day courier",
    summary: "Urgent consignments collected and taken straight to the destination in one dedicated van: no depots, no transfers.",
    detail: "For urgent consignments that cannot wait for an overnight network. One van, one job: we collect and drive straight to the destination.",
    points: ["Dedicated van, no depot stops", "Collection time confirmed when you book", "Anywhere in mainland Britain"],
    image: "/images/editorial-motorway.jpg",
    alt: "Deep navy commercial delivery van travelling along a British motorway at golden hour",
  },
  {
    id: "planned",
    name: "Planned and multi-drop",
    summary: "Booked-ahead collections, timed deliveries and routes with several drops, planned around live traffic.",
    detail: "Book ahead for a set collection or delivery window, or add several drops on one route. We plan each leg with live traffic and confirm realistic times.",
    points: ["Timed and booked-in deliveries", "Several collections or drops on one job", "Return journeys on request"],
    image: "/images/editorial-dispatch.jpg",
    alt: "Modern British logistics loading bay with wrapped pallets and parcels ready for dispatch",
  },
  {
    id: "contract",
    name: "Contract and overflow work",
    summary: "Regular routes and extra van capacity for businesses, courier companies and logistics firms.",
    detail: "Regular routes for businesses, and extra van capacity for courier and logistics companies when their own fleet is full.",
    points: ["Daily or weekly routes", "Overflow and subcontract jobs", "Account terms for regular customers"],
    image: "/images/editorial-business.jpg",
    alt: "Navy delivery vans at warehouse loading bays",
  },
];

export const steps = [
  { title: "Tell us the job", body: "Collection, delivery, timing and what's being moved." },
  { title: "Get a clear price", body: "Based on the route and van size, with any extras shown up front." },
  { title: "We collect", body: "The right van, sent from the nearest available driver." },
  { title: "Delivered direct", body: "Straight to the destination, and we confirm when it's done." },
];

export const reasons = [
  { title: "Dedicated vans", body: "Your goods go in their own van, direct to the destination." },
  { title: "Live-traffic planning", body: "We plan every job with live traffic data, so collection and delivery times are realistic." },
  { title: "Clear pricing", body: "A fixed price before we book, with nothing added later unless the job changes." },
  { title: "Five van sizes", body: "From a small van for a few boxes to an LWB for loads up to about 4 metres long." },
];

export const priceFactors = [
  { title: "Distance", body: "Road miles from collection to final delivery." },
  { title: "Van size", body: "The van your load needs." },
  { title: "Extra drops", body: "Each additional stop on the route." },
  { title: "Waiting and loading", body: "Time on site beyond the normal allowance, and help with loading." },
  { title: "Road charges", body: "Such as the London Congestion Charge, Dartford Crossing, M6 Toll or Tyne Tunnel, when the route uses them." },
  { title: "Timing", body: "Out-of-hours, urgent or difficult-access jobs." },
];

export const faqs = [
  { q: "What areas do you cover?", a: "We are based in Manchester and deliver anywhere in England, Scotland and Wales. Islands and anything needing a ferry are by arrangement." },
  { q: "How is the price worked out?", a: "Mainly by the road miles from collection to delivery and the size of van you need. Extra drops, waiting time, loading help, and road charges such as the London Congestion Charge, Dartford Crossing or M6 Toll are added where they apply. You get the price before we book anything." },
  { q: "Is the van dedicated to my job?", a: "Yes. A same-day job goes straight from your collection to your delivery in its own van, with no depot stops or other customers' goods." },
  { q: "How quickly can you collect?", a: "Tell us your collection window when you ask for a quote. We confirm a collection time when we book, based on where our nearest available van is and live traffic." },
  { q: "What information do you need for a quote?", a: "Collection and delivery postcodes, the date and time window, what is being moved (size, weight, number of items or pallets) and anything special such as tail-lift needs, extra drops or timed delivery." },
  { q: "Do your prices include VAT?", a: "Prices on this website and in our quotes are shown excluding VAT, where VAT applies." },
];
