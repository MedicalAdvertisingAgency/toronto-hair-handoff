export type CityData = {
  slug: string;
  name: string;
  region: string;
  driveTime: string;
  driveTimeWords: string;
  highway: string;
  exitNote: string;
  transit: string;
  rushHourAdd: string;
  isFar: boolean;
  travelLead?: string;
  neighborhoodsList: string;
  closingTrip: string;
  heroLead: string;
};

export const CITIES: Record<string, CityData> = {
  toronto: {
    slug: "toronto",
    name: "Toronto",
    region: "Greater Toronto Area",
    driveTime: "30 minutes",
    driveTimeWords: "thirty minutes",
    highway: "Gardiner Expressway and QEW",
    exitNote: "exit 118 for Trafalgar Road, head north, then right onto Cornwall Road",
    transit: "GO Lakeshore West from Union Station to Oakville GO (about 45 minutes), then a short Uber from the station to the clinic",
    rushHourAdd: "fifteen to thirty minutes",
    isFar: false,
    neighborhoodsList: "Downtown, the Annex, Yorkville, Rosedale, Leslieville, North York, Scarborough, and Etobicoke",
    closingTrip: "the thirty-minute drive west",
    heroLead:
      "Our clinic is in Oakville, thirty minutes west of downtown Toronto on the Gardiner and QEW. Patients drive in from every neighbourhood and take GO Transit from Union Station. Free parking, no fight for a spot, and an internationally trained surgical team who would otherwise require a flight to access.",
  },

  "oakville-flagship": {
    slug: "oakville-flagship",
    name: "Oakville",
    region: "Greater Toronto Area",
    driveTime: "in town",
    driveTimeWords: "in town",
    highway: "local roads",
    exitNote: "1495 Cornwall Road, Suite 31, with free parking on-site",
    transit: "Oakville GO is a five-minute drive from the clinic; many local patients walk or take a short Uber",
    rushHourAdd: "five minutes",
    isFar: false,
    neighborhoodsList: "Old Oakville, Glen Abbey, Bronte, Kerr Village, College Park, and Joshua Creek",
    closingTrip: "the short drive across town",
    heroLead:
      "Our clinic sits at 1495 Cornwall Road, in the heart of Oakville. If you live here, this is the most local hair restoration option in the GTA. Same surgeon-led model patients fly in from across Canada to access, just without the flight.",
  },

  mississauga: {
    slug: "mississauga",
    name: "Mississauga",
    region: "Greater Toronto Area",
    driveTime: "20 minutes",
    driveTimeWords: "twenty minutes",
    highway: "QEW west",
    exitNote: "exit 118 for Trafalgar Road, head north, then right onto Cornwall Road",
    transit: "GO Lakeshore West from Clarkson GO or Port Credit GO to Oakville GO (about six minutes), then a short Uber to the clinic",
    rushHourAdd: "ten or fifteen minutes",
    isFar: false,
    neighborhoodsList: "Erin Mills, Streetsville, Port Credit, Cooksville, and the Square One area",
    closingTrip: "the twenty-minute drive",
    heroLead:
      "Our clinic sits in Oakville, twenty minutes from most of Mississauga on the QEW. Patients drive in from Erin Mills, Streetsville, Port Credit, Cooksville, and the Square One area. Free parking, no downtown traffic, and an internationally trained surgical team you would otherwise need to fly somewhere to see.",
  },

  brampton: {
    slug: "brampton",
    name: "Brampton",
    region: "Greater Toronto Area",
    driveTime: "35 minutes",
    driveTimeWords: "thirty-five minutes",
    highway: "Highway 410 south to the QEW west",
    exitNote: "exit 118 for Trafalgar Road, head north, then right onto Cornwall Road",
    transit: "GO Kitchener line to Bramalea or Mount Pleasant GO, transfer to Lakeshore West at Union, then Uber from Oakville GO",
    rushHourAdd: "fifteen to twenty minutes",
    isFar: false,
    neighborhoodsList: "Bramalea, Mount Pleasant, Heart Lake, Springdale, Castlemore, and downtown Brampton",
    closingTrip: "the thirty-five-minute drive",
    heroLead:
      "Our clinic is in Oakville, about thirty-five minutes south of Brampton via the 410 and the QEW. Patients drive in from Bramalea, Mount Pleasant, Heart Lake, Springdale, and downtown Brampton. Free parking on-site, no Toronto traffic to fight, and a surgical team patients fly in from across the country to see.",
  },

  markham: {
    slug: "markham",
    name: "Markham",
    region: "Greater Toronto Area",
    driveTime: "50 minutes",
    driveTimeWords: "fifty minutes",
    highway: "Highway 407 ETR west",
    exitNote: "continue to the QEW interchange, then exit 118 for Trafalgar Road, north, right onto Cornwall Road",
    transit: "GO Stouffville line to Union, transfer to Lakeshore West, Uber from Oakville GO",
    rushHourAdd: "twenty to thirty minutes",
    isFar: false,
    neighborhoodsList: "Unionville, Cathedraltown, Markville, Cornell, Box Grove, and downtown Markham",
    closingTrip: "the trip across the 407",
    heroLead:
      "Our clinic is in Oakville, about fifty minutes from Markham via the 407 ETR. Patients drive in from Unionville, Cathedraltown, Markville, Cornell, and downtown Markham. Free parking on-site, and a surgical team patients regularly fly in from Vancouver, Calgary, and Halifax to see.",
  },

  vaughan: {
    slug: "vaughan",
    name: "Vaughan",
    region: "Greater Toronto Area",
    driveTime: "40 minutes",
    driveTimeWords: "forty minutes",
    highway: "Highway 407 ETR west",
    exitNote: "continue to the QEW interchange, then exit 118 for Trafalgar Road, north, right onto Cornwall Road",
    transit: "TTC subway to Vaughan Metropolitan Centre, transfer to GO Lakeshore West via Union; or drive direct",
    rushHourAdd: "fifteen to twenty-five minutes",
    isFar: false,
    neighborhoodsList: "Woodbridge, Maple, Thornhill, Concord, and the Vaughan Metropolitan Centre",
    closingTrip: "the forty-minute drive",
    heroLead:
      "Our clinic is in Oakville, about forty minutes from Vaughan via the 407 ETR. Patients drive in from Woodbridge, Maple, Thornhill, Concord, and the VMC area. Free parking on-site, and the same surgical team patients fly in from Vancouver, Calgary, and Halifax to access.",
  },

  "richmond-hill": {
    slug: "richmond-hill",
    name: "Richmond Hill",
    region: "Greater Toronto Area",
    driveTime: "45 minutes",
    driveTimeWords: "forty-five minutes",
    highway: "Highway 407 ETR west",
    exitNote: "continue to the QEW interchange, then exit 118 for Trafalgar Road, north, right onto Cornwall Road",
    transit: "GO Richmond Hill line to Union, transfer to Lakeshore West, Uber from Oakville GO",
    rushHourAdd: "twenty to thirty minutes",
    isFar: false,
    neighborhoodsList: "Oak Ridges, Bayview Hill, Mill Pond, and Richmond Hill central",
    closingTrip: "the forty-five-minute drive",
    heroLead:
      "Our clinic is in Oakville, about forty-five minutes from Richmond Hill via the 407 ETR. Patients drive in from Oak Ridges, Bayview Hill, Mill Pond, and central Richmond Hill. Free parking on-site, and a surgical team known well beyond the GTA.",
  },

  hamilton: {
    slug: "hamilton",
    name: "Hamilton",
    region: "Greater Toronto Area",
    driveTime: "30 minutes",
    driveTimeWords: "thirty minutes",
    highway: "QEW east",
    exitNote: "exit 118 for Trafalgar Road, head north, then right onto Cornwall Road",
    transit: "GO Lakeshore West direct from Hamilton GO or West Harbour GO to Oakville GO, then short Uber to the clinic",
    rushHourAdd: "ten to twenty minutes",
    isFar: false,
    neighborhoodsList: "Dundas, Ancaster, Stoney Creek, Westdale, downtown Hamilton, and the Mountain",
    closingTrip: "the thirty-minute drive east",
    heroLead:
      "Our clinic is in Oakville, thirty minutes east of Hamilton on the QEW. Patients drive in from Dundas, Ancaster, Stoney Creek, Westdale, and the Mountain. Free parking on-site, easy GO connection from Hamilton GO, and a surgical team patients fly in from across Canada to see.",
  },

  burlington: {
    slug: "burlington",
    name: "Burlington",
    region: "Greater Toronto Area",
    driveTime: "15 minutes",
    driveTimeWords: "fifteen minutes",
    highway: "QEW east",
    exitNote: "exit 118 for Trafalgar Road, head north, then right onto Cornwall Road",
    transit: "GO Lakeshore West from Burlington GO or Appleby GO to Oakville GO (about five minutes), then short Uber",
    rushHourAdd: "five to ten minutes",
    isFar: false,
    neighborhoodsList: "Aldershot, Tyandaga, Roseland, downtown Burlington, and Millcroft",
    closingTrip: "the fifteen-minute drive",
    heroLead:
      "Our clinic is in Oakville, fifteen minutes east of Burlington on the QEW. Patients drive in from Aldershot, Tyandaga, Roseland, downtown Burlington, and Millcroft. Free parking on-site, and the same internationally trained surgical team patients fly in from across Canada to see.",
  },

  "kitchener-waterloo": {
    slug: "kitchener-waterloo",
    name: "Kitchener-Waterloo",
    region: "Southwestern Ontario",
    driveTime: "an hour and ten minutes",
    driveTimeWords: "about seventy minutes",
    highway: "Highway 401 east",
    exitNote: "exit at Trafalgar Road south, then right onto Cornwall Road",
    transit: "GO Kitchener line from Kitchener Station or Guelph; or VIA Rail to Aldershot, ten minutes from the clinic",
    rushHourAdd: "twenty to thirty minutes",
    isFar: false,
    neighborhoodsList: "Waterloo, downtown Kitchener, Cambridge, and the university district",
    closingTrip: "the trip down the 401",
    heroLead:
      "Our clinic is in Oakville, about an hour and ten minutes east of Kitchener-Waterloo via the 401. Patients drive in from Waterloo, downtown Kitchener, Cambridge, and the university area. Free parking on-site, GO Kitchener service available, and a surgical team patients fly in from across Canada to see.",
  },

  ottawa: {
    slug: "ottawa",
    name: "Ottawa",
    region: "Eastern Ontario",
    driveTime: "four hours by car",
    driveTimeWords: "about four hours by car, ninety minutes by plane",
    highway: "Highway 416 south then 401 west",
    exitNote: "exit at Trafalgar Road south, then right onto Cornwall Road",
    transit: "Most Ottawa patients fly into Pearson (twenty minutes from the clinic by Uber) or take VIA Rail to Aldershot Station",
    rushHourAdd: "Toronto-area rush hour adds thirty to sixty minutes near the GTA",
    isFar: true,
    travelLead: "Most Ottawa patients fly into Pearson rather than drive. The flight is ninety minutes; Pearson is twenty minutes from the clinic.",
    neighborhoodsList: "the Glebe, Westboro, Kanata, Orleans, Barrhaven, and central Ottawa",
    closingTrip: "a one- or two-night trip",
    heroLead:
      "Our clinic is in Oakville. For Ottawa patients, this typically means a flight into Pearson and a one- or two-night stay nearby. The flight is ninety minutes, Pearson sits twenty minutes from the clinic, and we work with hotels within walking distance. The assessment process happens entirely by photo and Zoom before any travel.",
  },

  barrie: {
    slug: "barrie",
    name: "Barrie",
    region: "Greater Toronto Area",
    driveTime: "an hour and a half",
    driveTimeWords: "about ninety minutes",
    highway: "Highway 400 south to the 407 ETR west",
    exitNote: "continue to the QEW interchange, then exit 118 for Trafalgar Road, north, right onto Cornwall Road",
    transit: "GO Barrie line from Allandale Waterfront to Union, transfer to Lakeshore West, Uber from Oakville GO",
    rushHourAdd: "thirty to forty-five minutes",
    isFar: false,
    neighborhoodsList: "downtown Barrie, Allandale, Painswick, and Innisfil",
    closingTrip: "the drive south",
    heroLead:
      "Our clinic is in Oakville, about ninety minutes south of Barrie via the 400 and the 407. Patients drive in from downtown Barrie, Allandale, Painswick, and Innisfil. Free parking on-site, GO Barrie service if you would rather not drive, and a surgical team patients regularly fly in from Vancouver and Halifax to access.",
  },

  niagara: {
    slug: "niagara",
    name: "Niagara",
    region: "Niagara Region",
    driveTime: "an hour",
    driveTimeWords: "about an hour",
    highway: "QEW east",
    exitNote: "exit 118 for Trafalgar Road, head north, then right onto Cornwall Road",
    transit: "GO Lakeshore West from St. Catharines GO or Niagara Falls GO to Oakville GO, Uber from the station",
    rushHourAdd: "fifteen to twenty minutes",
    isFar: false,
    neighborhoodsList: "St. Catharines, Niagara Falls, Welland, Fonthill, Lincoln, and Pelham",
    closingTrip: "the hour-long drive",
    heroLead:
      "Our clinic is in Oakville, about an hour east of the Niagara region on the QEW. Patients drive in from St. Catharines, Niagara Falls, Welland, Fonthill, and Lincoln. Free parking on-site, GO Transit service from St. Catharines GO, and a surgical team patients fly in from across Canada to see.",
  },

  "london-ontario": {
    slug: "london-ontario",
    name: "London",
    region: "Southwestern Ontario",
    driveTime: "two hours",
    driveTimeWords: "about two hours",
    highway: "Highway 401 east",
    exitNote: "exit at Trafalgar Road south, then right onto Cornwall Road",
    transit: "VIA Rail from London to Aldershot Station, then a ten-minute Uber to the clinic",
    rushHourAdd: "thirty to sixty minutes near the GTA",
    isFar: true,
    travelLead: "Many London patients take VIA Rail to Aldershot rather than drive. Aldershot is ten minutes from the clinic.",
    neighborhoodsList: "Old North, Byron, Masonville, downtown London, and the Western University area",
    closingTrip: "the trip down the 401",
    heroLead:
      "Our clinic is in Oakville. For London patients, that is about two hours east on the 401, or roughly the same by VIA Rail to Aldershot. Most schedule it as a single-day trip, in for the procedure and home that evening, or stay overnight at a hotel near the clinic. Photo and Zoom assessment happens before any travel.",
  },

  windsor: {
    slug: "windsor",
    name: "Windsor",
    region: "Southwestern Ontario",
    driveTime: "three and a half to four hours",
    driveTimeWords: "about four hours by car, ninety minutes by plane",
    highway: "Highway 401 east the entire route",
    exitNote: "exit at Trafalgar Road south, then right onto Cornwall Road",
    transit: "VIA Rail from Windsor to Aldershot Station; or fly into Pearson (twenty minutes from the clinic)",
    rushHourAdd: "GTA rush hour adds thirty to sixty minutes near the end of the drive",
    isFar: true,
    travelLead: "Most Windsor patients either fly into Pearson or take VIA Rail to Aldershot rather than driving the full 401.",
    neighborhoodsList: "downtown Windsor, Walkerville, South Windsor, Tecumseh, and LaSalle",
    closingTrip: "a one- or two-night trip",
    heroLead:
      "Our clinic is in Oakville. For Windsor patients, the most common pattern is a flight into Pearson (ninety minutes, twenty minutes from the clinic) with a one- or two-night stay nearby. VIA Rail to Aldershot is the other route. Photo and Zoom assessment happens before any travel is booked.",
  },
};

export const CITY_SLUGS = Object.keys(CITIES);

export type CitySubpageType = "hub" | "fue" | "candidacy" | "treatment" | "journey";

export function cityMetadata(city: CityData, sub: CitySubpageType) {
  const driveBit = city.driveTime === "in town" ? "Local Clinic" : `${city.driveTime.replace(/^about /, "")} from clinic`;
  const credPart = city.isFar
    ? "Dr. Robert Jones, ABHRS Diplomate"
    : `Dr. Robert Jones | ${driveBit}`;

  switch (sub) {
    case "hub":
      return {
        title: {
          absolute: `Hair Transplant ${city.name} | ${credPart} | Free Consultation`,
        },
        description: city.isFar
          ? `Hair transplant for ${city.name} patients, performed in Oakville by Dr. Robert Jones, ABHRS Diplomate. 25 years, 6,000+ procedures. Call (905) 236-1048.`
          : `Hair transplant for ${city.name} patients, ${city.driveTime} away in Oakville. Dr. Robert Jones, ABHRS Diplomate. Free parking. Call (905) 236-1048.`,
        alternates: { canonical: `/locations/${city.slug}` },
      };
    case "fue":
      return {
        title: {
          absolute: `FUE Hair Transplant ${city.name} | ${credPart} | World's First Large-Session FUE 2003`,
        },
        description: city.isFar
          ? `FUE hair transplant for ${city.name} patients by Dr. Robert Jones, who performed the world's first large-session FUE in 2003. (905) 236-1048.`
          : `FUE hair transplant for ${city.name} patients, ${city.driveTime} from Oakville. Dr. Robert Jones, world's first large-session FUE 2003. (905) 236-1048.`,
        alternates: { canonical: `/locations/${city.slug}/fue-hair-transplant` },
      };
    case "candidacy":
      return {
        title: {
          absolute: `Hair Transplant Candidacy ${city.name} | Free Photo Assessment | Dr. Robert Jones, ABHRS Diplomate`,
        },
        description: `Find out if you're a hair transplant candidate. Free photo assessment for ${city.name} patients, reviewed in 48 hours by Dr. Robert Jones. (905) 236-1048.`,
        alternates: { canonical: `/locations/${city.slug}/understanding-your-case` },
      };
    case "treatment":
      return {
        title: {
          absolute: `Hair Loss Treatment Options ${city.name} | Surgical + Non-Surgical | Dr. Robert Jones`,
        },
        description: `Hair loss treatment options for ${city.name} patients: FUE, FUT, PRP, finasteride, exosomes. Honest framework by Dr. Robert Jones. (905) 236-1048.`,
        alternates: { canonical: `/locations/${city.slug}/hair-loss-treatment` },
      };
    case "journey":
      return {
        title: {
          absolute: `Hair Transplant Journey ${city.name} | From Photos to 12-Month Results | Dr. Robert Jones`,
        },
        description: city.isFar
          ? `What to expect as a ${city.name} hair transplant patient: photos, Zoom, travel logistics, procedure day, recovery. Dr. Robert Jones. (905) 236-1048.`
          : `What to expect as a ${city.name} hair transplant patient: photos, Zoom, ${city.driveTime} drive, procedure day, recovery. Dr. Robert Jones. (905) 236-1048.`,
        alternates: { canonical: `/locations/${city.slug}/what-to-expect` },
      };
  }
}

export function hubSubCards(city: CityData) {
  return [
    {
      type: "Procedure",
      title: "FUE Hair Transplant",
      italicTail: `for ${city.name}.`,
      description: `What FUE actually involves. Why it matters who is holding the instrument. What procedure day looks like for ${city.name} patients.`,
      href: `/locations/${city.slug}/fue-hair-transplant`,
    },
    {
      type: "Candidacy",
      title: "Understanding",
      italicTail: "Your Case.",
      description:
        "Donor density, the loss pattern, your age, the trajectory. Five variables that decide whether surgery is on the table, and how the assessment starts from your phone.",
      href: `/locations/${city.slug}/understanding-your-case`,
    },
    {
      type: "Treatment",
      title: "Hair Loss Treatment",
      italicTail: "Options.",
      description:
        "Two paths, surgical and non-surgical. What works, what does not, and how to figure out which path actually fits your situation.",
      href: `/locations/${city.slug}/hair-loss-treatment`,
    },
    {
      type: "Patient Journey",
      title: "What to Expect",
      italicTail: `as a ${city.name} Patient.`,
      description:
        "From the first photo submission to month-eighteen results. The travel, the procedure day, the shed phase, the timeline. Everything mapped out.",
      href: `/locations/${city.slug}/what-to-expect`,
    },
  ];
}

export function siblingSubCards(
  city: CityData,
  current: "fue" | "candidacy" | "treatment" | "journey",
) {
  const all = [
    {
      key: "fue",
      type: "Procedure",
      title: "FUE Hair Transplant",
      italicTail: `for ${city.name}.`,
      description: "A detailed look at FUE, the surgeon-led distinction, and the logistics from your city.",
      href: `/locations/${city.slug}/fue-hair-transplant`,
    },
    {
      key: "candidacy",
      type: "Candidacy",
      title: "Understanding",
      italicTail: "Your Case.",
      description: "What determines a treatment recommendation and who is a strong candidate for surgery.",
      href: `/locations/${city.slug}/understanding-your-case`,
    },
    {
      key: "treatment",
      type: "Treatment",
      title: "Hair Loss Treatment",
      italicTail: "Options.",
      description: "Surgical and non-surgical paths, who belongs in each, and how to find your starting point.",
      href: `/locations/${city.slug}/hair-loss-treatment`,
    },
    {
      key: "journey",
      type: "Patient Journey",
      title: "What to Expect",
      italicTail: `as a ${city.name} Patient.`,
      description: "The full arc, from first photo submission to month-eighteen results.",
      href: `/locations/${city.slug}/what-to-expect`,
    },
  ] as const;

  const siblings = all.filter((c) => c.key !== current).map(({ key, ...rest }) => rest);
  siblings.push({
    type: "Location Hub",
    title: city.name,
    italicTail: "Overview.",
    description: `Back to the main ${city.name} page for directions, transit, and the clinic record.`,
    href: `/locations/${city.slug}`,
    cta: "Back to overview",
  } as never);

  return siblings;
}
