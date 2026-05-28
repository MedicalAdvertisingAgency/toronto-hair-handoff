import type { MetadataRoute } from "next";
import { CITY_SLUGS } from "@/lib/cityData";

const BASE = "https://toronto.hair";

const CITY_SUBPAGES = [
  "fue-hair-transplant",
  "understanding-your-case",
  "hair-loss-treatment",
  "what-to-expect",
] as const;

const CELEBRITY_SLUGS = [
  "wayne-rooney", "drake", "joe-rogan", "andre-agassi", "matthew-mcconaughey",
  "john-travolta", "jude-law", "jeff-bezos", "the-weeknd", "tyra-banks",
  "ariana-grande", "keira-knightley", "naomi-campbell", "jada-pinkett-smith",
  "cristiano-ronaldo", "mo-salah", "daniel-craig", "nicolas-cage",
] as const;

type Tier = {
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  urls: readonly string[];
};

const tiers: Tier[] = [
  {
    priority: 1.0,
    changeFrequency: "weekly",
    urls: ["/"],
  },
  {
    priority: 0.95,
    changeFrequency: "monthly",
    urls: [
      "/procedures/fue-hair-transplant",
      "/procedures",
      "/contact/book-consultation",
      "/contact/photo-consultation",
      "/non-surgical/combined-regenerative-treatment",
      "/procedures/fut-hair-transplant",
      "/procedures/female-hair-transplant",
      "/procedures/repair-and-revision",
    ],
  },
  {
    priority: 0.85,
    changeFrequency: "monthly",
    urls: [
      "/procedures/eyebrow-transplant",
      "/procedures/beard-transplant",
      "/procedures/hairline-design",
      "/procedures/fue-vs-fut",
      "/procedures/fue-hair-transplant/large-session-fue",
      "/procedures/fue-hair-transplant/no-shave-fue",
      "/procedures/fue-hair-transplant/body-hair-transplant",
      "/why-toronto-hair/medical-director",
      "/why-toronto-hair/the-jones-technique",
      "/why-toronto-hair",
      "/why-toronto-hair/credentials",
      "/why-toronto-hair/surgeon-led",
      "/why-toronto-hair/our-team",
    ],
  },
  {
    priority: 0.7,
    changeFrequency: "monthly",
    urls: [
      "/hair-loss",
      "/hair-loss/male-pattern-baldness",
      "/hair-loss/female-pattern-hair-loss",
      "/hair-loss/male-pattern-baldness/norwood-scale-explained",
      "/hair-loss/female-pattern-hair-loss/ludwig-scale-explained",
      "/hair-loss/dht-and-hair-loss",
      "/hair-loss/am-i-a-candidate",
      "/hair-loss/3-cycles-of-hair-growth",
      "/hair-loss/causes/androgenetic-alopecia",
      "/hair-loss/causes/postpartum-hair-loss",
      "/hair-loss/causes/menopause-hair-loss",
      "/hair-loss/causes/alopecia-areata",
      "/hair-loss/causes/telogen-effluvium",
      "/hair-loss/causes/traction-alopecia",
      "/hair-loss/causes/scarring-alopecias",
      "/hair-loss/hair-loss-in-your-20s",
      "/hair-loss/hair-loss-in-your-30s",
      "/hair-loss/hair-loss-in-your-40s",
      "/non-surgical",
      "/non-surgical/finasteride",
      "/non-surgical/minoxidil",
      "/non-surgical/prp",
      "/non-surgical/exosomes",
      "/non-surgical/low-level-laser-therapy",
      "/non-surgical/scalp-micropigmentation",
      "/results",
      "/results/reviews",
      "/results/stories",
      "/results/stories/long-term-10-year-followup",
      "/results/stories/female-patient-no-longer-needs-wig",
    ],
  },
  {
    priority: 0.6,
    changeFrequency: "monthly",
    urls: [
      "/patients",
      "/patients/your-journey/stage-1-understanding-hair-loss",
      "/patients/your-journey/stage-2-finding-your-solution",
      "/patients/your-journey/stage-3-choosing-a-doctor",
      "/patients/your-journey/stage-4-the-consultation",
      "/patients/your-journey/stage-5-the-procedure",
      "/patients/your-journey/stage-6-recovery-and-results",
      "/patients/considering-turkey",
      "/patients/pre-procedure",
      "/patients/day-of-procedure",
      "/patients/post-procedure-care",
      "/patients/follow-up-schedule",
      "/patients/long-term-care",
      "/patients/faq",
      "/patients/insurance",
      "/patients/travel-to-toronto",
      "/patients/later-in-life",
      "/why-toronto-hair/training",
      "/why-toronto-hair/press",
      "/why-toronto-hair/transparency",
      "/why-toronto-hair/built-to-last",
      "/why-toronto-hair/canadian-standards",
      "/why-toronto-hair/founding-story",
      "/why-toronto-hair/oakville-clinic",
      "/resources/norwood-tool",
      "/resources/graft-calculator",
      "/resources/candidacy-quiz",
      "/resources/glossary",
    ],
  },
  {
    priority: 0.5,
    changeFrequency: "monthly",
    urls: [
      "/resources",
      "/resources/blog",
      "/resources/celebrity-hair-transplants",
      "/resources/research-and-publications",
      "/resources/expert-references",
      "/resources/downloadable-guides",
      "/contact/oakville-clinic",
    ],
  },
  {
    priority: 0.4,
    changeFrequency: "monthly",
    urls: CELEBRITY_SLUGS.map(
      (slug) => `/resources/celebrity-hair-transplants/${slug}`,
    ),
  },
  {
    priority: 0.3,
    changeFrequency: "monthly",
    urls: CITY_SLUGS.flatMap((slug) => [
      `/locations/${slug}`,
      ...CITY_SUBPAGES.map((sub) => `/locations/${slug}/${sub}`),
    ]),
  },
  {
    priority: 0.2,
    changeFrequency: "yearly",
    urls: [
      "/legal/privacy",
      "/legal/terms",
      "/legal/accessibility",
      "/sitemap",
    ],
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return tiers.flatMap((tier) =>
    tier.urls.map((url) => ({
      url: `${BASE}${url}`,
      lastModified: now,
      changeFrequency: tier.changeFrequency,
      priority: tier.priority,
    })),
  );
}
