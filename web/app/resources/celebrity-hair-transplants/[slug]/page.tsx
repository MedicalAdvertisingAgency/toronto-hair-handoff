import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CelebrityPage,
  type CelebSource,
  type ConditionFacts,
  type ImageReference,
  type TreatmentFacts,
} from "@/components/page/CelebrityPage";

type Disclosure = "confirmed" | "denied" | "speculated" | "styling-damage" | "alopecia-areata";

type Profile = {
  slug: string;
  name: string;
  era: string;
  summary: string;
  observation: string;
  technique: string;
  estimate: string;
  notes: string;
  disclosure: Disclosure;
  sources: CelebSource[];
  conditionFacts?: ConditionFacts;
  treatmentFacts?: TreatmentFacts;
  medicalLiteratureContext?: string;
  educationalTakeaway?: string;
  imageReferences?: ImageReference[];
};

const profiles: Record<string, Profile> = {
  "wayne-rooney": {
    slug: "wayne-rooney",
    name: "Wayne Rooney",
    era: "2011 to present (~14 years)",
    disclosure: "confirmed",
    summary:
      "Two FUE hair transplants publicly confirmed: first June 2011 (he announced it himself on Twitter), refinement in 2013, both at Harley Street Hair Clinic in London. Combined ~3,000 grafts focused on the frontal hairline. Standard early-onset androgenetic alopecia treated successfully with surgery; the second procedure was needed because native hair around the original grafts continued to thin (which is exactly why most surgeons recommend pairing transplants with finasteride or minoxidil). The cleanest, most-cited celebrity disclosure in modern hair restoration.",
    observation:
      "Rooney's restoration is publicly documented. He confirmed his first procedure on Twitter on June 4, 2011, and a second procedure in 2013. The photographic record shows pre-2011 Norwood III with significant temporal recession; post-2011 restored frontal density that has held into his 40s.",
    technique:
      "The 2011 procedure was performed at Harley Street Hair Clinic, London, reported as FUE focused on the frontal hairline and temple closure. The 2013 procedure was a refinement. Combined estimate ~3,000–3,700 grafts, focused on the front.",
    estimate:
      "Publicly reported figures across both procedures: roughly 2,000–3,000 grafts. Consistent with a Norwood III–IV pattern requiring frontal restoration plus modest crown work, typical for a 25-year-old patient.",
    notes:
      "One of the most useful celebrity case studies because Rooney genuinely disclosed the work (including the original tweet) and has been photographed continuously since. Demonstrates that early-onset cases benefit from early intervention paired with maintenance, and that a refinement session at 18–24 months is a common reasonable approach.",
    conditionFacts: {
      pattern: "Norwood III progressing toward early Norwood IV at the time of his first transplant, with temporal recession plus visible mid-scalp/crown thinning.",
      ageOfOnset: "~18. Photos from his Euro 2004 debut already show temple recession; he himself said “I was going bald at 25.”",
      progression:
        "Visible thinning continued between procedures; the 2013 second transplant was needed after additional native hair loss around the original grafts.",
      medicalContext: "Standard androgenetic alopecia. No underlying condition disclosed.",
      notable:
        "First major Premier League footballer to publicly own a transplant. Did it on his own terms via Twitter rather than via tabloid leak.",
    },
    treatmentFacts: {
      confirmed:
        "Two FUE hair transplants at Harley Street Hair Clinic, London: first June 2011, second 2013, same clinic and surgeon team. Combined ~3,000–3,700 grafts focused on the frontal hairline and mid-scalp.",
      denied: "N/A. He has openly discussed both procedures.",
      acknowledgedRegimen: "Has not publicly disclosed using finasteride or minoxidil, though most post-transplant patients use both.",
    },
    medicalLiteratureContext:
      "Rooney's case is a textbook example of early-onset androgenetic alopecia, where progression continues even after surgery. Most hair-restoration guidelines (ISHRS, BAD) recommend pairing transplants with medical therapy (finasteride 1mg and/or topical minoxidil 5%) to slow native-hair loss around the grafts. A single transplant rarely \”ends\” male pattern baldness in a 25-year-old; multi-stage planning is the norm.",
    educationalTakeaway:
      "Rooney's two-procedure timeline shows what early-onset patients should plan for, not fear: a transplant restores what's already gone, but it doesn't stop genetic loss in the surrounding native hair. Patients who start losing hair in their early twenties benefit most from a long-term plan that combines surgery with proven medical therapy, and from choosing a surgeon comfortable doing follow-up sessions years later. Public disclosures like Rooney's also helped destigmatize the procedure for an entire generation of male patients.",
    imageReferences: [
      {
        label: "Wayne Rooney's confirmation tweet (X / Twitter, June 4, 2011)",
        url: "https://x.com/waynerooney/status/76938881710301184",
        description: "The original \"Just to confirm to all my followers I have had a hair transplant. I was going bald at 25 why not.\" post.",
      },
      {
        label: "BBC News — Wayne Rooney has hair transplant (June 2011)",
        url: "https://www.bbc.com/news/uk-england-manchester-13657373",
        description: "UK mainstream coverage with side-by-side photos around the procedure.",
      },
      {
        label: "Daily Mail Sport — Wayne Rooney's hair transformation",
        url: "https://www.dailymail.co.uk/sport/football/article-2002091/Wayne-Rooney-hair-transplant-Man-Utd-stars-confirms-Twitter.html",
        description: "Photo timeline from his Everton / early Manchester United days through post-transplant.",
      },
      {
        label: "Wimpole Clinic — What's happened to Wayne Rooney's hair",
        url: "https://wimpoleclinic.com/blog/whats-happened-wayne-rooneys-hair/",
        description: "Clinical analysis with archived editorial photos from 2004 Euros, 2011, and 2013.",
      },
    ],
    sources: [
      { label: "Wayne Rooney's original Twitter confirmation (June 4, 2011)", url: "https://x.com/waynerooney/status/76938881710301184" },
      { label: "BBC News — Wayne Rooney has hair transplant", url: "https://www.bbc.com/news/uk-england-manchester-13657373" },
      { label: "Belgravia Centre — \"Hair we go\" Wayne Rooney tweets about hair transplant", url: "https://www.belgraviacentre.com/blog/hairwego-wayne-rooney-tweets-about-hair-transplant" },
      { label: "The Private Clinic — Wayne Rooney's 2nd hair transplant", url: "https://www.theprivateclinic.co.uk/blog/footballer-wayne-rooney-had-his-2nd-hair-transplant-at-the-weekend/" },
      { label: "Wimpole Clinic — What's happened to Wayne Rooney's hair", url: "https://wimpoleclinic.com/blog/whats-happened-wayne-rooneys-hair/" },
    ],
  },

  "drake": {
    slug: "drake",
    name: "Drake",
    era: "2010 to present",
    disclosure: "confirmed",
    summary:
      "Confirmed COVID-19 hair-loss episode in August 2021 (he addressed it himself on Instagram): a textbook post-viral telogen effluvium that grew back. No transplant publicly confirmed; the styling cycles (heart-shave, braids, buzz with line-up) are mostly artistic. The most useful real-world reference for distinguishing illness-driven shedding from genetic hair loss.",
    observation:
      "Hairline changes have been widely discussed in music press across the 2010s. In August 2021, after fans mocked the fading heart-shaved hairstyle on his Certified Lover Boy era, Drake addressed it directly in an Instagram comment: he had contracted COVID, the hair grew back unevenly, and he had to start the style over.",
    technique:
      "Drake has not confirmed a transplant procedure. He has confirmed a temporary hair-loss episode tied to COVID-19 and post-illness shedding (a recognised medical phenomenon; see telogen effluvium). Any longer-term density questions remain speculative.",
    estimate:
      "Not applicable for the COVID episode (transient telogen effluvium typically self-resolves within 6–12 months). Speculative work, if any, would be conservative FUE targeting hairline density.",
    notes:
      "Drake's case is most useful as a real-world reference for COVID-induced telogen effluvium. The hair returned. Restoration speculation about him is otherwise unconfirmed.",
    conditionFacts: {
      pattern: "Diffuse thinning at the crown plus some frontal recession; consistent with mild-to-moderate androgenetic alopecia. Plus a documented post-viral telogen-effluvium episode tied to COVID-19.",
      ageOfOnset: "Visible thinning chatter started around 2018; his own public acknowledgement of hair loss came in 2021 (post-COVID).",
      progression: "Has cycled between braids, low buzz with line-up, and the 2021 heart shape, styling choices that read in the press as both hiding and showcasing the hairline.",
      medicalContext: "His August 2021 Instagram caption attributed the hair-loss episode to COVID-19, consistent with documented post-viral telogen effluvium. He has not disclosed androgenetic alopecia as a separate diagnosis.",
      notable: "A rare hip-hop figure to openly link his shedding to a viral illness rather than deflect.",
    },
    treatmentFacts: {
      confirmed: "No publicly confirmed transplant or medical regimen.",
      denied: "Has not formally denied a transplant; barber-community speculation exists but no on-record confirmation either way.",
      acknowledgedRegimen: "Only the COVID-related shedding required regrowth time. No products named.",
    },
    medicalLiteratureContext:
      "Post-COVID telogen effluvium has been formally documented in the dermatology literature (a 2021 Lancet correspondence and follow-up JAAD studies) showing diffuse hair shedding 2–3 months after infection, with full recovery typical in 6–12 months. Roughly 95% of TE patients regrow their hair without treatment once the trigger resolves; topical minoxidil can shorten the recovery curve.",
    educationalTakeaway:
      "Drake's case illustrates the difference between temporary stress / illness shedding (telogen effluvium) and permanent genetic hair loss. A patient who notices sudden diffuse shedding 2–3 months after a serious illness, surgery, or major life stressor should be evaluated for telogen effluvium before assuming androgenetic alopecia. The timelines, prognoses, and treatments are entirely different. Patience and reassurance are often the right answer.",
    imageReferences: [
      { label: "Hypebeast — Drake says COVID-19 messed up his Certified Lover Boy heart hairstyle", url: "https://hypebeast.com/2021/8/drake-says-covid-19-messed-up-certified-lover-boy-heart-hairstyle-info", description: "Drake's own explanation that the heart shape became smaller because of post-COVID shedding." },
      { label: "Paper Magazine — Drake says COVID-19 messed up his hairstyle", url: "https://www.papermag.com/drake-covid-certified-lover-boy", description: "Verbatim caption: \"the BBL effect can be related to my hair growing back at different rates… COVID is also a contributor.\"" },
      { label: "E! News — Drake's drastic new look", url: "https://www.eonline.com/news/1408736/drake-debuts-drastic-new-look-and-the-internet-is-in-their-feelings", description: "Editorial coverage of his evolving styles (braids, buzz, line-up)." },
    ],
    sources: [
      { label: "Paper Mag — Drake confirms COVID hair loss (Aug 2021)", url: "https://www.papermag.com/drake-covid-certified-lover-boy" },
      { label: "Hypebeast — Drake on Certified Lover Boy heart-shave", url: "https://hypebeast.com/2021/8/drake-says-covid-19-messed-up-certified-lover-boy-heart-hairstyle-info" },
      { label: "BET — Drake reveals COVID-19 caused hair loss", url: "https://www.bet.com/article/o0orsi/drake-reveals-covid-19-caused-hair-loss" },
      { label: "Cleveland Clinic — Telogen effluvium reference", url: "https://my.clevelandclinic.org/health/diseases/24486-telogen-effluvium" },
    ],
  },

  "joe-rogan": {
    slug: "joe-rogan",
    name: "Joe Rogan",
    era: "Late 1980s to present",
    disclosure: "confirmed",
    summary:
      "Self-disclosed three FUT (strip-surgery) procedures in his late 20s, late-1980s / early-1990s, long before modern FUE existed. Has talked openly on his podcast about regret over the linear donor scar (\"it looks like a smile\"). Now permanently shaved. The clearest cautionary tale in hair restoration for choosing FUT in your 20s if there's any chance you'll ever want to wear hair short.",
    observation:
      "Rogan has spoken openly on his own podcast (The Joe Rogan Experience) about undergoing three FUT (strip surgery) procedures in his 20s, the resulting linear donor scar, and his regret about the cosmetic outcome. He began shaving his head in his early 40s (the mid-2000s) and has maintained a shaved look since.",
    technique:
      "Three FUT (strip) procedures in the late 1980s / early 1990s, performed before the modern FUE era. Rogan has described the strip-scar outcome as a key reason he transitioned to a permanently shaved head, consistent with a generation of patients who underwent strip surgery before FUE became widely available.",
    estimate:
      "Not applicable to a contemporary case read. Rogan's self-disclosed work predates modern FUE technique entirely.",
    notes:
      "One of the most genuinely useful public cases in this archive: direct first-person disclosure including the part most clinics avoid discussing (regret about an older technique). His case is a real-world argument for: (1) a thorough donor-area conversation before any strip procedure today, (2) considering FUE specifically when donor scarring is a concern, and (3) the legitimate option of a permanently shaved head if surgical outcomes don't meet expectations.",
    conditionFacts: {
      pattern: "Advanced androgenetic alopecia, progressing to a Norwood VI/VII horseshoe pattern that he now shaves.",
      ageOfOnset: "Around age 25; first transplant at 26.",
      progression: "Three FUT (strip) procedures between roughly age 26–28, after which native hair continued to thin around the grafts.",
      medicalContext: "Standard androgenetic alopecia. No underlying medical condition disclosed.",
      notable: "Refreshingly blunt about regret. Repeatedly says he wishes he'd just gone bald earlier.",
    },
    treatmentFacts: {
      confirmed: "Three Follicular Unit Transplantation (FUT / strip) procedures performed in his late twenties (clinic and surgeon never named publicly). Linear donor scar visible on the occiput.",
      denied: "N/A.",
      acknowledgedRegimen: "No medications publicly discussed. Eventually shaved his head and has stayed shaved.",
    },
    medicalLiteratureContext:
      "Rogan's case captures the historical pivot from FUT (strip harvesting) to FUE (individual follicular extraction). FUT, while still used today by some surgeons for high-graft-count cases, leaves a linear donor scar that becomes problematic if the patient ever wants to wear hair short. The other lesson is that transplanting at Norwood III–IV without medical therapy, and without anticipating future loss, frequently produces unsatisfying results once native hair recedes around the grafts (a pattern well-described in ISHRS surgical-planning guidelines).",
    educationalTakeaway:
      "For shave-friendly patients especially, Rogan's experience is a cautionary tale: choosing FUT in your twenties locks out the option of ever cleanly shaving down without revealing a scar. Modern FUE leaves only tiny dot scars that disappear at very short clipper lengths. The deeper lesson is bigger than technique: patients should plan for what they'll look like at age 50, not just age 30, before committing to surgery.",
    imageReferences: [
      { label: "EssentiallySports — Joe Rogan talks about the scar on the back of his head", url: "https://www.essentiallysports.com/ufc-mma-news-i-had-a-hair-transplant-joe-rogan-talks-about-the-scar-on-the-back-of-his-head/", description: "Verbatim quote with embedded clip." },
      { label: "Wimpole Clinic — Joe Rogan's hair transplant analysis", url: "https://wimpoleclinic.com/blog/joe-rogan-hair-transplant/", description: "Clinical analysis with photo timeline from Fear Factor era forward." },
    ],
    sources: [
      { label: "EssentiallySports — Joe Rogan on his transplant scar", url: "https://www.essentiallysports.com/ufc-mma-news-i-had-a-hair-transplant-joe-rogan-talks-about-the-scar-on-the-back-of-his-head/" },
      { label: "Wimpole Clinic — Joe Rogan's hair transplant", url: "https://wimpoleclinic.com/blog/joe-rogan-hair-transplant/" },
      { label: "Sportskeeda — Joe Rogan transplant scar expert analysis", url: "https://www.sportskeeda.com/mma/news-does-joe-rogan-hair-transplant-scar-expert-explains-may-gone-wrong" },
    ],
  },

  "andre-agassi": {
    slug: "andre-agassi",
    name: "Andre Agassi",
    era: "1980s to 1990s",
    disclosure: "confirmed",
    summary:
      "Wore a custom hairpiece (the famous bleached mullet was a wig stitched onto his real hair) through the late 1980s and early 1990s, disclosed candidly in his 2009 memoir Open. Shaved his head in 1995 and went on to win 7 of his 8 Grand Slams afterward. Predates modern medical therapy entirely; the strongest celebrity case for the psychological benefit of acceptance over concealment.",
    observation:
      "Agassi acknowledged hairpiece use during his tennis career. The disclosure appears prominently in his 2009 autobiography Open and was widely covered when the book was published. He shaved his head in 1995 and went on to win 7 of his 8 Grand Slams as a bald man.",
    technique: "Custom hairpiece (no surgical restoration). Stitched onto his real hair as a wig solution for the famous 80s/early-90s mullet era.",
    estimate: "Not applicable. Agassi's case is non-surgical.",
    notes:
      "Agassi remains one of the most-cited public figures who has explicitly disclosed hair concerns and the non-surgical solution he chose. Useful for patients considering non-surgical alternatives, particularly hair systems and hairpieces, as a long history of public-figure precedent.",
    conditionFacts: {
      pattern: "Androgenetic alopecia with significant frontal and crown loss starting in his early twenties. By his own account, hair was already shedding in the late 1980s.",
      ageOfOnset: "~19–22.",
      progression: "Documented in his memoir Open: he describes finding clumps of hair on his pillow and in the shower, leading to the decision to wear a hairpiece.",
      medicalContext: "Standard androgenetic alopecia.",
      notable: "The famous \"mullet\" was a wig stitched onto his real hair. He shaved down completely in 1995 and won the bulk of his Grand Slams afterward.",
    },
    treatmentFacts: {
      confirmed: "No surgical treatment. Used a custom hairpiece throughout the late 80s and early 90s; shaved down in 1995.",
      denied: "N/A.",
      acknowledgedRegimen: "None medical. Purely cosmetic camouflage followed by full acceptance.",
    },
    medicalLiteratureContext:
      "Agassi's experience predates modern medical therapy adoption. Finasteride wasn't FDA-approved for hair loss until 1997, and by then he had already shaved. His case is a classic illustration of how, before effective pharmacotherapy and modern FUE existed, men with progressive androgenetic alopecia had limited options: cope with cosmetic camouflage or accept baldness.",
    educationalTakeaway:
      "Agassi's story is the strongest argument in celebrity hair history for the psychological benefit of acceptance over concealment. He won the bulk of his Grand Slams after he stopped trying to hide it. For patients exploring options, the takeaway is that camouflage (wigs, concealer fibers, dense styling) carries real psychological cost (fear of exposure, fear of losing the disguise) that should be weighed honestly against the alternatives, including doing nothing and embracing the bald look.",
    imageReferences: [
      { label: "Tennis.com — French Open 1990, Agassi almost flips wig in first Slam final", url: "https://www.tennis.com/news/articles/rewatch-french-open-1990-agassi-almost-flips-wig-in-first-slam-final", description: "Match footage and stills from the day the hairpiece nearly fell apart." },
      { label: "France 24 — Andre Agassi reveals he used to wear a wig", url: "https://www.france24.com/en/20091102-sport-tennis-andre-agassi-wig-autobiography-crystal-meth-usa", description: "Mainstream coverage of the 2009 memoir reveal with archive photos." },
      { label: "BroBible — Why Andre Agassi wore a wig for a big chunk of his career", url: "https://brobible.com/sports/article/andre-agassi-wig/", description: "Photo timeline from the mullet era through to the shaved head." },
    ],
    sources: [
      { label: "Tennis.com — Agassi 1990 French Open wig story", url: "https://www.tennis.com/news/articles/rewatch-french-open-1990-agassi-almost-flips-wig-in-first-slam-final" },
      { label: "France 24 — Agassi reveals he wore a wig", url: "https://www.france24.com/en/20091102-sport-tennis-andre-agassi-wig-autobiography-crystal-meth-usa" },
      { label: "BroBible — Andre Agassi wig timeline", url: "https://brobible.com/sports/article/andre-agassi-wig/" },
    ],
  },

  "matthew-mcconaughey": {
    slug: "matthew-mcconaughey",
    name: "Matthew McConaughey",
    era: "Late 1990s to present",
    disclosure: "denied",
    summary:
      "Has publicly DENIED a hair transplant, including pushing back at a surgeon who claimed credit (TMZ, March 2022). Attributes his regrowth to 20+ years of daily Regenix scalp treatment (he's been a customer since 1999). Healthline and other medical reviewers note no peer-reviewed clinical evidence supports Regenix specifically; the proven non-surgical alternatives are finasteride and minoxidil. Useful case study in survivorship bias.",
    observation:
      "Photographs from McConaughey's late 1990s and early 2000s film cycle (The Wedding Planner, 2001) showed visible recession; his density has visibly improved across the 2010s. McConaughey has actively denied a hair transplant in multiple public forums and openly attributes regrowth to two-decades-plus daily use of the topical product line Regenix and an associated scalp routine.",
    technique:
      "Per McConaughey's own statement: no transplant, no finasteride, daily Regenix use. From his 2020 memoir Greenlights: \"I was fully committed to it — no Propecia, no nothing, it was just manual labor.\" In March 2022 he separately pushed back on a surgeon publicly claiming to have performed a transplant on him.",
    estimate:
      "Not applicable. McConaughey is a denied-transplant, attributes-to-topical-regimen case. Independent dermatology evaluation of Regenix has been mixed: Healthline ran a piece evaluating the product line with experts skeptical of strong efficacy claims.",
    notes:
      "An unusual public case: a major figure who has been specific and consistent about NOT having had a transplant. The honest takeaway for patients is that some forms of early-stage recession are responsive to non-surgical regimens, and that the mechanism by which any specific product produces results is rarely as well-validated as the marketing implies. Worth considering the underlying mechanism (and the well-supported alternatives: finasteride, minoxidil) before committing to a less-validated brand.",
    conditionFacts: {
      pattern: "1990s photos show a baseball-sized thinning area at the crown plus some frontal recession, consistent with early-stage androgenetic alopecia (~Norwood III).",
      ageOfOnset: "Mid-twenties (mid-1990s, around the Dazed and Confused / A Time to Kill era).",
      progression: "Halted / reversed in his account; current hair is thicker than his late-90s low point.",
      medicalContext: "Androgenetic alopecia. He explicitly says \"no Propecia, no nothing\" in his memoir Greenlights.",
      notable: "Has a stronger documented denial than almost any celebrity in this list, both in print (Greenlights) and via TMZ in March 2022.",
    },
    treatmentFacts: {
      confirmed: "20+ years of daily Regenix scalp treatment (a non-prescription topical containing vitamins, minerals, and plant extracts including chamomile, citrus, tea tree oil, and Aragon). Customer since 1999 per the Regenix CEO.",
      denied: "A hair transplant. He told TMZ a surgeon's claim of having performed his transplant was \"a big, fat lie.\" Also denies Propecia / finasteride.",
      acknowledgedRegimen: "Regenix only; daily application; he describes it as \"manual labor\" in Greenlights.",
    },
    medicalLiteratureContext:
      "There is no peer-reviewed clinical evidence that Regenix produces the kind of regrowth McConaughey claims; Healthline's medical review found no controlled trials supporting the product. The two interventions with the strongest evidence for early-stage AGA remain finasteride (oral 1mg, FDA-approved 1997) and minoxidil (topical 2–5% or low-dose oral). McConaughey's reported regrowth is unusual without those agents and not reproducible from the published literature on cosmetic scalp tonics.",
    educationalTakeaway:
      "McConaughey's case is a useful lesson in survivorship bias. One celebrity testimonial, even a sincere one, isn't a clinical trial. Patients shopping for a regrowth solution should weigh the strength of evidence, not the strength of celebrity advocacy. The treatments with peer-reviewed efficacy in early AGA are finasteride and minoxidil; expensive proprietary scalp treatments without published trials are usually not a substitute.",
    imageReferences: [
      { label: "TMZ — Matthew McConaughey says surgeon lied about hair transplant (March 1, 2022)", url: "https://www.tmz.com/2022/03/01/matthew-mcconaughey-surgeon-lied-hair-transplant/", description: "Original on-record denial; includes 1990s-vs-now photo comparisons." },
      { label: "TMZ — McConaughey helped save Regenix during pandemic (March 6, 2022)", url: "https://www.tmz.com/2022/03/06/hair-oil-company-regenix-matthew-mcconaughey-helped-business-survive/", description: "Regenix CEO confirms McConaughey has been a customer since 1999." },
      { label: "Healthline — Does McConaughey hair treatment Regenix really work?", url: "https://www.healthline.com/health-news/matthew-mcconaughey-promotes-it-but-does-hair-treatment-regenix-really-work", description: "Medical evaluation of the product." },
      { label: "Newsweek — McConaughey clears up hair transplant rumor", url: "https://www.newsweek.com/matthew-mcconaughey-clears-hair-transplant-rumor-after-battling-baldness-1684506", description: "Mainstream coverage of his pushback." },
    ],
    sources: [
      { label: "TMZ — McConaughey on the surgeon's transplant claim (March 2022)", url: "https://www.tmz.com/2022/03/01/matthew-mcconaughey-surgeon-lied-hair-transplant/" },
      { label: "Healthline — Does Regenix really work?", url: "https://www.healthline.com/health-news/matthew-mcconaughey-promotes-it-but-does-hair-treatment-regenix-really-work" },
      { label: "SCMP — Why McConaughey says he didn't need a transplant", url: "https://www.scmp.com/lifestyle/fashion-beauty/article/3170770/why-matthew-mcconaughey-didnt-need-hair-transplant-hair" },
      { label: "TMZ — Regenix saved by McConaughey (March 2022)", url: "https://www.tmz.com/2022/03/06/hair-oil-company-regenix-matthew-mcconaughey-helped-business-survive/" },
      { label: "Newsweek — McConaughey clears up rumor", url: "https://www.newsweek.com/matthew-mcconaughey-clears-hair-transplant-rumor-after-battling-baldness-1684506" },
    ],
  },

  "john-travolta": {
    slug: "john-travolta",
    name: "John Travolta",
    era: "1990s to present",
    disclosure: "confirmed",
    summary:
      "Decades of progressively more sophisticated hairpieces from approximately the late 1990s through 2018, then publicly debuted a fully shaved head on January 6, 2019 (the Instagram photo with daughter Ella). Credits rapper Pitbull for the inspiration. The clearest demonstration that the shaved-head option is available at any age and can read as a confident, accepted public look.",
    observation:
      "Travolta's hair was the subject of long-running press speculation about hairpieces and restoration across multiple decades. On January 6, 2019, he publicly debuted a fully shaved head via Instagram (with daughter Ella) and has maintained that look since. He told Good Morning America the shave was \"a whim\" for a New Year's idea.",
    technique:
      "Travolta has not formally confirmed earlier hairpiece use, but the photographic record across the 1990s–2018 period shows visibly different hair patterns at different appearances, consistent with hairpiece use during the period. The 2019 reveal collapses that question entirely.",
    estimate:
      "Not applicable to current state (publicly shaved). Earlier work was likely a combination of hairpieces and styling.",
    notes:
      "A useful real-world demonstration that the shaved-head option is always available and can credibly arrive at any age. For patients weighing \"restore vs. shave,\" Travolta's 65-year-old reveal is a public-record example of the latter producing a confident, accepted public look.",
    conditionFacts: {
      pattern: "Androgenetic alopecia, eventually progressing to roughly Norwood V–VI before he shaved down.",
      ageOfOnset: "Early 1980s (Saturday Night Fever / Grease era hair was natural; thinning began afterwards).",
      progression: "Camouflaged with progressively higher-quality wigs and hairpieces from approximately the late 1990s through 2018.",
      medicalContext: "Standard androgenetic alopecia; no underlying condition disclosed.",
      notable: "Credited rapper Pitbull with inspiring him to shave it off on New Year's Eve 2018.",
    },
    treatmentFacts: {
      confirmed: "Long-term hairpiece use, then a shaved head as of January 2019.",
      denied: "Has never publicly addressed surgical hair restoration.",
      acknowledgedRegimen: "None.",
    },
    medicalLiteratureContext:
      "Hairpiece / system wear over decades is a viable cosmetic option but carries documented risks: contact dermatitis from adhesives, traction-related thinning at the perimeter where systems attach, and scalp microbiome changes from occlusion. Modern alternatives (FUE transplant, finasteride, low-dose oral minoxidil, scalp micropigmentation) give patients options Travolta didn't have in 1985.",
    educationalTakeaway:
      "Travolta's late-life pivot to embracing baldness is the bookend to Agassi's: the relief of stopping the maintenance can be greater than the discomfort of acceptance. For patients in their 50s and 60s weighing whether to keep up a hairpiece or hair-system regimen, his trajectory is a reminder that a clean shave is a legitimate \"treatment\": zero medication side effects, zero surgical recovery, and surprisingly positive public reception.",
    imageReferences: [
      { label: "Billboard — John Travolta's bald look on Instagram (Jan 2019)", url: "https://www.billboard.com/music/music-news/john-travolta-bald-photo-8492722/", description: "The moment he debuted his shaved head publicly." },
      { label: "AJC — John Travolta unveils new bald look", url: "https://www.ajc.com/entertainment/look-john-travolta-unveils-new-bald-look-instagram/7LMBosQU7Dpn2hK6RHSnJM/", description: "Mainstream news coverage with embedded photo." },
      { label: "Daily Beast — Balding celebs who sprout instant hair", url: "https://www.thedailybeast.com/john-travolta-nicolas-cage-and-more-balding-celebs-who-sprout-instant-hair-photos/", description: "Editorial photo essay covering his hairpiece era." },
    ],
    sources: [
      { label: "Refinery29 — John Travolta shaved his head", url: "https://www.refinery29.com/en-us/2019/01/221165/john-travolta-shaved-his-head" },
      { label: "Today — Travolta's bold bald transformation", url: "https://www.today.com/style/john-travolta-transforms-new-year-see-star-s-bold-bald-t146370" },
      { label: "Billboard — John Travolta's bald look", url: "https://www.billboard.com/music/music-news/john-travolta-bald-photo-8492722/" },
      { label: "Wimpole Clinic — Travolta hair transplant or toupee", url: "https://wimpoleclinic.com/blog/john-travoltas-hair-transplant-toupee-or-not-toupee/" },
    ],
  },

  "jude-law": {
    slug: "jude-law",
    name: "Jude Law",
    era: "Mid-1990s to present",
    disclosure: "confirmed",
    summary:
      "Mild Norwood II–III recession visible since the mid-1990s. Has explicitly chosen NOT to restore and has named his hairline as part of his identity (\"It's so vital to who I am\"), citing Jack Nicholson as inspiration. Stable, slow recession over 20+ years managed entirely with shorter-cut styling. The clearest celebrity argument for doing nothing when that's actually the right answer.",
    observation:
      "Jude Law has visibly receded since the mid-1990s, going from a full head of hair in early film roles (Shopping, 1994) to a notably higher hairline by the 2010s. Mainstream men's-style press has framed Law as a model of accepting a receding hairline rather than restoring it.",
    technique:
      "Not a restoration case. Law has continued to work with his recession rather than against it. The visible hair in recent decades is shorter, age-appropriate, and styled to suit the recession rather than disguise it.",
    estimate: "Not applicable. Law is a 'chose not to restore' case.",
    notes:
      "Genuinely useful as a public counter-case to the assumption that every male public figure restores. Law's career has continued without restoration; the natural progression of his hairline has not visibly impacted his casting.",
    conditionFacts: {
      pattern: "Classic M-shaped frontal recession with thinning at the temples; Norwood II progressing to Norwood III over two decades.",
      ageOfOnset: "Already visible by 1994 (Shopping); pronounced by his early 30s.",
      progression: "Slow and stable. Has not progressed past Norwood III despite being in his 50s.",
      medicalContext: "Androgenetic alopecia; nothing else publicly disclosed.",
      notable: "Has explicitly named his receding hairline as part of his identity (\"It's so vital to who I am\") and pointed to Jack Nicholson as a hairline he admired.",
    },
    treatmentFacts: {
      confirmed: "None.",
      denied: "Has never confirmed a transplant; clinic-side analysis is split, with some hair surgeons noting visual fluctuation and others noting stable, slow recession plus styling.",
      acknowledgedRegimen: "Has discussed only styling: texture paste and clay, kept medium length to disguise the M-shape via volume rather than coverage.",
    },
    medicalLiteratureContext:
      "Slow, stable Norwood II–III recession in a 50-something man with no cosmetic intervention is consistent with mild AGA, where genetic predisposition exists but expression is moderate. For these patients, dermatologists often discuss medical therapy (oral or topical minoxidil; finasteride if appropriate) as a maintenance option, not because dramatic regrowth is needed.",
    educationalTakeaway:
      "Jude Law is the celebrity case that argues most directly for not doing anything. Mild, stable recession in a man whose confidence is intact and whose styling works around it doesn't require treatment. The hardest decision in hair restoration is sometimes the decision to accept that what you have is enough, a decision he's modeled publicly for two decades.",
    imageReferences: [
      { label: "Men's Journal — Jude Law is embracing his receding hairline", url: "https://www.mensjournal.com/grooming/jude-law-receding-hairline", description: "Mainstream men's-grooming editorial with side-by-side photos." },
      { label: "HuffPost UK — Jude Law on his distinctive hairline", url: "https://www.huffingtonpost.co.uk/entry/jude-law-addresses-distinctive-hairline_uk_678a4481e4b097ab56973ce9", description: "His own quotes on aging and Jack Nicholson as inspiration." },
      { label: "Belgravia Centre — The hat is off, but so too is Jude Law's hair", url: "https://www.belgraviacentre.com/blog/the-hat-is-off-but-so-too-is-jude-laws-hair", description: "Paparazzi photo timeline of the hairline." },
    ],
    sources: [
      { label: "Men's Journal — Jude Law embracing his receding hairline", url: "https://www.mensjournal.com/grooming/jude-law-receding-hairline" },
      { label: "HuffPost UK — Jude Law's distinctive hairline", url: "https://www.huffingtonpost.co.uk/entry/jude-law-addresses-distinctive-hairline_uk_678a4481e4b097ab56973ce9" },
      { label: "Belgravia Centre — Jude Law hair", url: "https://www.belgraviacentre.com/blog/the-hat-is-off-but-so-too-is-jude-laws-hair" },
    ],
  },

  "jeff-bezos": {
    slug: "jeff-bezos",
    name: "Jeff Bezos",
    era: "2000s to present",
    disclosure: "speculated",
    summary:
      "Previously advanced androgenetic alopecia (Norwood VI by 2007); has shaved his head since approximately 2013. In July 2025, post his Sun Valley appearance after his wedding to Lauren Sánchez, multiple outlets covered visible regrowth, described as natural donor-zone return rather than surgical. No public statement from Bezos. Demonstrates donor-area follicle persistence even after a decade of close cropping.",
    observation:
      "Bezos visibly shaved or close-cropped from approximately 2013 onward, presenting a clean bald look through most of his Amazon CEO and post-CEO public appearances. In July 2025, after his Sun Valley appearances following his wedding to Lauren Sánchez, multiple outlets covered visible regrowth at the sides and back, described as natural donor-zone regrowth rather than surgical.",
    technique:
      "No procedure confirmed. The July 2025 coverage explicitly framed the visible hair as natural regrowth from previously shaved donor area, not a transplant. He has never publicly addressed restoration.",
    estimate:
      "Not applicable to the visible regrowth (natural donor density returning). Speculative work, if any, has not been publicly confirmed.",
    notes:
      "Useful as a public-record case for what natural donor-zone regrowth looks like in a man in his early 60s who has been shaving for over a decade. Demonstrates the persistence of donor-area follicles even after years of close cropping.",
    conditionFacts: {
      pattern: "Significant crown and frontal loss visible by his late 30s. By 2007 photos he had a horseshoe pattern with hair only at the back and sides (Norwood VI).",
      ageOfOnset: "Visible thinning present in 1997 Amazon-warehouse photos when he was 33.",
      progression: "Continued progression through his 30s and into his 40s; began shaving fully circa 2013.",
      medicalContext: "Standard androgenetic alopecia.",
      notable: "Recent (2024–2025) photos show hair that some observers attribute to a transplant or medical therapy; Bezos has not commented.",
    },
    treatmentFacts: {
      confirmed: "None; no public statement.",
      denied: "No formal denial.",
      acknowledgedRegimen: "None.",
    },
    medicalLiteratureContext:
      "A man in his early 60s with previously advanced AGA who appears with measurably more hair has, realistically, three options on the table: an FUE transplant (donor area at the back/sides typically still has hair even in Norwood VI), low-dose oral minoxidil and/or finasteride, or scalp micropigmentation combined with hair systems. ISHRS notes that transplant candidates over 60 do well with realistic density goals, especially if pattern stability is established.",
    educationalTakeaway:
      "Bezos demonstrates that hair-restoration decisions don't have a deadline. Patients who shaved their heads in their 30s and 40s often reconsider in their 50s and 60s when life circumstances change. The takeaway: even patients with previously advanced loss can be transplant candidates if their donor area is still strong and their loss has stabilized. Age alone is not a contraindication.",
    imageReferences: [
      { label: "Hello Magazine — Jeff Bezos' head-turning then-and-now photos", url: "https://www.hellomagazine.com/celebrities/877453/jeff-bezos-head-turning-then-and-now-photos-from-high-schooler-to-amazon-billionaire/", description: "Full chronology from Princeton to today." },
      { label: "Hello Magazine — Bezos shows off hair transformation (2025)", url: "https://www.hellomagazine.com/healthandbeauty/hair/843856/jeff-bezos-shows-off-new-hair-ditches-bald-look/", description: "Recent Sun Valley appearances showing fuller gray fringe." },
      { label: "Bored Panda — Bezos ditches signature bald look (2025)", url: "https://www.boredpanda.com/jeff-bezos-stuns-fans-by-ditching-signature-bald-look-just-weeks-after-marrying/", description: "Gallery of the post-wedding transformation." },
    ],
    sources: [
      { label: "Parade — Jeff Bezos hair transformation (July 2025)", url: "https://parade.com/news/jeff-bezos-debuts-bold-hair-transformation-2-weeks-after-lauren-sanchez-wedding-photos-july-2025" },
      { label: "E! News — Jeff Bezos no longer bald", url: "https://www.eonline.com/news/1419787/jeff-bezos-shows-hair-no-longer-bald-after-wedding" },
      { label: "Hello Magazine — Bezos new hair after wedding", url: "https://www.hellomagazine.com/healthandbeauty/hair/843856/jeff-bezos-shows-off-new-hair-ditches-bald-look/" },
    ],
  },

  "the-weeknd": {
    slug: "the-weeknd",
    name: "The Weeknd",
    era: "2015 to present",
    disclosure: "confirmed",
    summary:
      "Not a hair-loss case. Every dramatic hair change (Beauty Behind the Madness 2015 dreadlocks → Starboy 2016 short cut → Dawn FM 2022 grey-styled concept) is a documented styling decision tied to album narrative. Included specifically to clarify that not every celebrity hair transformation is medical. Sometimes a haircut is just a haircut.",
    observation:
      "Hair changes across album cycles (Beauty Behind the Madness 2015 dreadlocks → Starboy 2016 short cut → Dawn FM 2022 grey-styled concept) have been deliberate artistic choices. The Weeknd has discussed each change publicly as a stylistic decision tied to album narrative.",
    technique:
      "Not a hair-restoration case. The Weeknd's hair changes are documented as styling decisions made for album imagery. He has not addressed pattern hair loss or any restoration procedure.",
    estimate: "Not applicable. There is no public indication of a hair-restoration procedure.",
    notes:
      "Included in this archive primarily to clarify what is and isn't a hair-restoration case. Stylistic hair changes, even dramatic ones, aren't medical interventions and shouldn't be confused with surgical or non-surgical hair restoration.",
    conditionFacts: {
      pattern: "No public record of pattern hair loss. His hair changes have been styling choices, not medical interventions.",
      ageOfOnset: "N/A.",
      progression: "Opposite trajectory to most names on this list. He had abundant hair, sculpted it into iconic dreadlocks, and cut them voluntarily for lifestyle reasons.",
      medicalContext: "None disclosed.",
      notable: "Told the Wall Street Journal he keeps the cut-off dreadlocks \"in a safe.\"",
    },
    treatmentFacts: {
      confirmed: "None. No medical or surgical hair intervention publicly known.",
      denied: "N/A.",
      acknowledgedRegimen: "None.",
    },
    medicalLiteratureContext:
      "Long-term dreadlock wear is associated in dermatology literature with traction alopecia at the frontal hairline and temples, particularly when locks are heavy and long-maintained, but not all dreadlock-wearers develop it. Tesfaye has not described any traction-related changes. The cultural and personal-identity dimensions of locks (formation, cutting) are well-discussed in trichology and Black-hair-specific literature.",
    educationalTakeaway:
      "The Weeknd's story is a useful counterweight to the rest of this list: not every dramatic hair change is medical. Sometimes a celebrity haircut is just a haircut, a styling choice for sleep, comfort, and a new visual era. Patients who panic at every shed hair benefit from remembering that the loudest hair stories in pop culture often have nothing to do with hair loss at all.",
    imageReferences: [
      { label: "NME — The Weeknd explains why he cut his hair", url: "https://www.nme.com/news/music/the-weeknd-explains-hair-cut-1886423", description: "Verbatim quotes from his Wall Street Journal interview about the 2016 Starboy-era cut." },
      { label: "Refinery29 — The Weeknd reveals new afro hair and mustache at TIFF (2019)", url: "https://www.refinery29.com/en-us/2019/09/8376383/the-weeknd-new-afro-hair-mustache-look", description: "TIFF red-carpet documentation." },
      { label: "Men's Haircuts — The true story behind The Weeknd's hair", url: "https://menshaircuts.com/the-weeknd-hair/", description: "Chronological photo essay from the early dreadlock era through the After Hours afro." },
    ],
    sources: [
      { label: "NME — The Weeknd explains haircut", url: "https://www.nme.com/news/music/the-weeknd-explains-hair-cut-1886423" },
      { label: "Billboard — The Weeknd on Dawn FM grey hair", url: "https://www.billboard.com/music/rb-hip-hop/the-weeknd-gray-hair-dawn-fm-album-cover-1235015306/" },
      { label: "Refinery29 — The Weeknd new afro hair (2019)", url: "https://www.refinery29.com/en-us/2019/09/8376383/the-weeknd-new-afro-hair-mustache-look" },
    ],
  },

  "tyra-banks": {
    slug: "tyra-banks",
    name: "Tyra Banks",
    era: "2011 to present",
    disclosure: "confirmed",
    summary:
      "Confirmed stress-induced shedding in 2011 (during the Modelland book promotion cycle): a textbook case of telogen effluvium triggered by a major life stressor. Recovered after the stressor resolved. Useful illustration that \"alopecia\" is a generic term for hair loss; stress-driven diffuse shedding is self-limiting and entirely different from genetic pattern loss.",
    observation:
      "Banks publicly confirmed stress-induced alopecia during the Modelland book promotion cycle in 2011, telling the Wall Street Journal she had developed \"a little alopecia from the stress\" of writing the book. Major outlets (Essence, NBC News, HuffPost) covered the disclosure at the time.",
    technique: "Stress-induced alopecia / telogen effluvium. Typically transient and recoverable when the underlying stressor resolves. Not a surgical case.",
    estimate: "Not applicable.",
    notes:
      "Useful as a real-world reference for stress-induced shedding. The pattern is recognised dermatologically: a major life stressor can trigger synchronised shedding that becomes visible 2–4 months later. Almost always temporary; recovery follows resolution of the stressor.",
    conditionFacts: {
      pattern: "Stress-induced alopecia (most likely telogen effluvium) tied to a specific period (2009–2011, while writing Modelland). Plus styling-related damage from years of professional weaves and extensions in editorial work.",
      ageOfOnset: "~37–38 during the Modelland writing period.",
      progression: "Recovered after the stressor ended.",
      medicalContext: "She used the word \"alopecia\" colloquially; clinically her presentation matched stress-driven telogen effluvium rather than alopecia areata.",
      notable: "Has openly modeled both natural Afro-textured hair and wig-wearing as legitimate styling choices.",
    },
    treatmentFacts: {
      confirmed: "Returned to her natural hair texture in subsequent years; uses wigs / weaves intermittently as styling rather than concealment.",
      denied: "N/A.",
      acknowledgedRegimen: "None medical; her recovery was described in terms of stress reduction.",
    },
    medicalLiteratureContext:
      "Telogen effluvium (TE) is the most common cause of diffuse hair shedding in women. Acute TE typically resolves within 3–6 months once the stressor is removed; ~95% of patients fully recover within 2–3 months of the trigger ending. Cosmetically significant regrowth, however, can take 12–18 months. The American Academy of Dermatology emphasizes reassurance and stress management as primary interventions, with topical minoxidil sometimes used to accelerate regrowth.",
    educationalTakeaway:
      "Tyra's case is a reminder that \"alopecia\" is a generic medical term meaning hair loss. It does not always mean alopecia areata, and it does not always mean permanent. Diffuse shedding triggered by a major life stressor is most often telogen effluvium, which is self-limiting. Patients who notice pillow-clumps after a divorce, surgery, illness, or career crunch should be evaluated for TE before pursuing aggressive treatments.",
    imageReferences: [
      { label: "NBC News — Stress made Tyra's hair fall out", url: "https://www.nbcnews.com/health/body-odd/stress-made-tyras-hair-fall-out-why-flna1c6437133", description: "Coverage of her 2011 WSJ disclosure." },
      { label: "Essence — Tyra Banks loses hair while writing Modelland", url: "https://www.essence.com/news/tyra-banks-loses-hair-while-writing-modelland/", description: "Black-press coverage of the same disclosure." },
      { label: "BuzzFeed — Tyra's real hair without weave or wigs", url: "https://www.buzzfeed.com/essencegant/tyra-banks-real-hair-no-weave-wig", description: "Modern photo of her natural texture." },
    ],
    sources: [
      { label: "Essence — Banks loses hair while writing Modelland", url: "https://www.essence.com/news/tyra-banks-loses-hair-while-writing-modelland/" },
      { label: "NBC News — Banks on stress-induced hair loss", url: "https://www.nbcnews.com/health/body-odd/stress-made-tyras-hair-fall-out-why-flna1c6437133" },
      { label: "HuffPost — Banks on stress alopecia", url: "https://www.huffpost.com/entry/tyra-banks-says-she-had-s_n_1016111" },
      { label: "Cleveland Clinic — Telogen Effluvium reference", url: "https://my.clevelandclinic.org/health/diseases/24486-telogen-effluvium" },
    ],
  },

  "ariana-grande": {
    slug: "ariana-grande",
    name: "Ariana Grande",
    era: "2014 to present",
    disclosure: "styling-damage",
    summary:
      "Confirmed bleach damage and traction stress from her early career (4 years of bi-weekly bleaching for the Cat Valentine role + heavy high-tension extensions). Her own quote: \"My actual hair is so broken it looks absolutely ratchet.\" Recovery began in 2020 lockdown when she stopped extensions and let natural curls return. The clearest celebrity demonstration of hair damage versus hair loss: fundamentally different problems.",
    observation:
      "Ariana Grande has personally confirmed her own hair damage from years of bleaching, dyeing, and high-tension extensions during her Victorious / early-career years. Quote from 2014 (E! News): \"My actual hair is so broken it looks absolutely ratchet.\" Her 2018 Dangerous Woman Diaries docuseries elaborated.",
    technique:
      "Not a hair-restoration case. Grande's documented hair issue is traction alopecia and bleach-related damage from styling, not pattern hair loss. Treatment for traction alopecia involves removing the source of tension and allowing follicles to recover, not surgical restoration.",
    estimate: "Not applicable. Grande's case is dermatological / styling-recovery, not surgical.",
    notes:
      "Included specifically to clarify that traction alopecia from extensions and high-tension hairstyles is real, common, and entirely separate from genetic pattern hair loss. Patients who suspect styling-related damage should consult a dermatologist (not a hair-restoration surgeon) to confirm the absence of scarring before considering any further treatment.",
    conditionFacts: {
      pattern: "Combination of chemical / processing damage (4 years of bi-weekly bleach + red dye for the Cat Valentine role) and traction stress (high ponytails with extensions). No documented pattern hair loss.",
      ageOfOnset: "Late teens during the Victorious / Sam & Cat run (~2010–2014).",
      progression: "Recovery began in lockdown 2020 when she stopped wearing extensions and let natural curl pattern return.",
      medicalContext: "Chemical damage and traction risk, not androgenetic alopecia.",
      notable: "Her own quote, \"my actual hair is so broken it looks absolutely ratchet,\" is one of the most candid celebrity admissions of styling-induced damage.",
    },
    treatmentFacts: {
      confirmed: "Reduced extension use and chemical treatments post-2020; let natural curls regrow.",
      denied: "No transplant rumors of substance to deny.",
      acknowledgedRegimen: "Stopped bleach / dye cycle; reduced extensions.",
    },
    medicalLiteratureContext:
      "Repeated bleaching disrupts disulfide bonds in keratin and increases hair-shaft fragility, leading to breakage that mimics hair loss. Tight high-ponytails with heavy extensions cause traction alopecia, which is initially reversible but becomes scarring / permanent if continued. AAD and Skin of Color Society guidelines recommend abandoning the offending hairstyle as the first-line intervention; topical minoxidil and intralesional steroids are second-line for stubborn cases.",
    educationalTakeaway:
      "Grande's story shows the difference between hair loss and hair damage. What looks like balding can sometimes be breakage from chemical processing or tension, fully reversible if the offending behavior stops in time. Patients with thinning that correlates with bleaching, frequent dyeing, or tight styles should let their stylist and dermatologist diagnose damage versus loss before exploring medication or surgery.",
    imageReferences: [
      { label: "E! News — Ariana Grande on broken hair (2014)", url: "https://www.eonline.com/news/502246/ariana-grande-defends-her-hair-extensions-my-actual-hair-is-so-broken-it-looks-absolutely-ratchet", description: "Verbatim quote on bleach-damage from the Cat Valentine years." },
      { label: "W Magazine — Ariana Grande without her ponytail", url: "https://www.wmagazine.com/story/ariana-grande-long-hair-no-ponytail-sweetener-tour", description: "Editorial photo essay." },
      { label: "Refinery29 — Embracing natural curls during self-isolation (2020)", url: "https://www.refinery29.com/en-us/2020/03/9628448/ariana-grande-natural-curly-hair-quarantine", description: "Lockdown recovery photos." },
    ],
    sources: [
      { label: "E! News — Ariana Grande on broken hair (2014)", url: "https://www.eonline.com/news/502246/ariana-grande-defends-her-hair-extensions-my-actual-hair-is-so-broken-it-looks-absolutely-ratchet" },
      { label: "Neiman Dermatology — Thank U, Next: traction alopecia analysis", url: "https://neimandermatology.com/thank-u-next-to-traction-alopecia/" },
      { label: "W Magazine — Ariana Grande hair", url: "https://www.wmagazine.com/story/ariana-grande-long-hair-no-ponytail-sweetener-tour" },
    ],
  },

  "keira-knightley": {
    slug: "keira-knightley",
    name: "Keira Knightley",
    era: "2010 to present",
    disclosure: "styling-damage",
    summary:
      "Confirmed five years of wig use (~2011–2016) due to severe chemical damage from constant on-set dyeing across the Pirates / Pride and Prejudice / Atonement / Anna Karenina film cycles. Her own words: hair \"literally began to fall out.\" Recovered after pregnancy plus a break from chemical processing. NOT pattern loss: follicle health was intact, the shaft was breaking. Clearest case of follicle vs shaft health.",
    observation:
      "Knightley personally confirmed in 2016 interviews (TIME, Marie Claire UK) that she had been wearing wigs for approximately five years due to extensive hair damage from constant on-set dyeing across the Pirates / Pride and Prejudice / Atonement / Anna Karenina film cycles. She described her hair as having \"literally began to fall out.\" Per her account, the hair recovered following pregnancy.",
    technique:
      "Not a hair-restoration case. Knightley's documented hair issue was acute damage from chemical processing, not pattern hair loss. Treatment was time off from chemical exposure and wig use during recovery.",
    estimate: "Not applicable.",
    notes:
      "Included as a public-record reference for severe styling-related damage. The honest takeaway: hair can sustain real damage from sustained chemical processing, but with proper rest typically recovers, particularly if the underlying follicles are healthy. Knightley's case ended in recovery, not in pattern loss.",
    conditionFacts: {
      pattern: "Chemical-induced damage and breakage, not pattern alopecia. From repeated dye jobs for film roles.",
      ageOfOnset: "Damage accumulated over multiple film roles in her twenties; she went to wigs in her late 20s / early 30s.",
      progression: "Hair recovered after pregnancy and a five-year break in active dyeing.",
      medicalContext: "Chemical damage (essentially trichorrhexis-style fragility from peroxide exposure).",
      notable: "In 2016 she clarified she wasn't bald, just heavily damaged: \"It got so bad that my hair literally began to fall out of my head.\"",
    },
    treatmentFacts: {
      confirmed: "Wig-wearing for five years (~2011–2016) on red carpets and off-set, allowing natural hair to recover.",
      denied: "She publicly clarified she does not have pattern hair loss.",
      acknowledgedRegimen: "Stopping color treatments, plus pregnancy, which she says coincided with regrowth.",
    },
    medicalLiteratureContext:
      "Breakage from repeated bleach / peroxide is well-documented in trichology literature: the hair shaft loses tensile strength, becomes porous, and snaps mid-shaft. Recovery is possible only because the follicle itself is unharmed; the visible regrowth is the original follicle producing healthy new hair once the chemical insult stops. Postpartum hormone shifts can also temporarily increase hair density (the inverse of postpartum telogen effluvium).",
    educationalTakeaway:
      "Knightley's case is the clearest celebrity demonstration that follicle health and shaft health are different problems. A patient with damaged-looking, breaking hair from styling / dye doesn't need a transplant. They need to stop the offending chemical exposure and let new growth come in. Wigs are a perfectly legitimate treatment for the cosmetic gap during recovery.",
    imageReferences: [
      { label: "TIME — Keira Knightley reveals she wore wigs for 5 years", url: "https://time.com/4459024/keira-knightley-wigs-hair-loss/", description: "Original 2016 InStyle disclosure with photos." },
      { label: "TIME — Knightley wants you to know she isn't going bald", url: "https://time.com/4483716/keira-knightley-not-going-bald/", description: "Clarifying follow-up." },
      { label: "Marie Claire UK — Keira Knightley reveals five years of wig use", url: "https://www.marieclaire.co.uk/news/beauty-news/keira-knightley-reveals-that-she-s-had-to-wear-a-wig-for-the-last-five-years-253529", description: "UK editorial coverage." },
    ],
    sources: [
      { label: "TIME — Keira Knightley wig disclosure", url: "https://time.com/4459024/keira-knightley-wigs-hair-loss/" },
      { label: "Marie Claire UK — Knightley five years of wigs", url: "https://www.marieclaire.co.uk/news/beauty-news/keira-knightley-reveals-that-she-s-had-to-wear-a-wig-for-the-last-five-years-253529" },
      { label: "Refinery29 — Knightley hair-loss secret", url: "https://www.refinery29.com/en-us/2016/08/120659/keira-knightley-hair-loss-secret" },
    ],
  },

  "naomi-campbell": {
    slug: "naomi-campbell",
    name: "Naomi Campbell",
    era: "2010s to present",
    disclosure: "styling-damage",
    summary:
      "Acknowledged traction alopecia from decades of tight braids, weaves, and extensions throughout her modelling career. Visible bald patches at the temples first documented in 2012; her own ES Magazine quote: \"I lost all of it with extensions.\" The highest-profile public case of traction alopecia: under-recognised, preventable, and fully reversible only if caught before scarring sets in.",
    observation:
      "Campbell has acknowledged traction alopecia from years of tight braids, weaves, and hair extensions throughout her modelling career. Visible bald patches at the temples were documented during a 2019 photoshoot and discussed in interviews around that time.",
    technique:
      "Traction alopecia is caused by sustained mechanical tension on hair follicles. Treatment depends on severity: early traction alopecia is reversible; sustained damage can produce permanent follicular loss requiring dermatological assessment and, in select cases where scarring is absent and disease is stable, surgical restoration.",
    estimate:
      "If restoration were pursued in her case: dermatology consultation would be the correct first step to confirm absence of scarring and stable disease. Surgical work in active traction alopecia produces poor results.",
    notes:
      "Educationally important: traction alopecia is one of the most under-recognised, preventable causes of hair loss in patients of color in particular. Sustained styling tension produces real, sometimes permanent damage. The first intervention is always to remove the source of tension; surgical restoration is only appropriate after disease has stabilised.",
    conditionFacts: {
      pattern: "Traction alopecia at the frontal hairline and temples. Bald patches characteristic of long-term tension from weaves, extensions, and tight styles.",
      ageOfOnset: "Public photos showing the loss appeared in 2012 (age ~42), but the underlying tension would have accumulated over decades of editorial work.",
      progression: "Some regrowth reported after she changed her styling practices.",
      medicalContext: "Traction alopecia, the dominant styling-related hair-loss pattern in Black women.",
      notable: "Her disclosure to ES Magazine (\"I lost all of it with extensions\") was an unusually direct admission for a working supermodel.",
    },
    treatmentFacts: {
      confirmed: "Reduced use of damaging extensions; switched to wigs as a cosmetic option.",
      denied: "N/A.",
      acknowledgedRegimen: "Behavioral change (stopping the offending styles); no medical regimen disclosed.",
    },
    medicalLiteratureContext:
      "Traction alopecia affects roughly one-third of women of African descent who wear high-tension styles for extended periods (per CCID 2018, \"Traction alopecia: the root of the problem\"). Early-stage TA is fully reversible if styling stops; late-stage TA progresses to scarring (cicatricial) alopecia and is permanent. Treatment guidelines emphasize: (1) abandoning the offending hairstyle; (2) topical / intralesional steroids for inflammatory phase; (3) topical 5% minoxidil for regrowth; (4) hair transplantation for severe stable cases.",
    educationalTakeaway:
      "Naomi Campbell's case is the highest-profile demonstration that traction alopecia is reversible only if caught early. The single most important treatment is stopping the tension, immediately. Patients with thinning along the hairline from braids, weaves, or extensions should not wait for visible bald patches before consulting a dermatologist. By the time a patch appears, the window for non-surgical recovery is narrowing.",
    imageReferences: [
      { label: "ABC News — Naomi Campbell's hair-weave disaster (2012)", url: "https://abcnews.go.com/blogs/entertainment/2012/08/naomi-campbells-hair-weave-disaster", description: "Original 2012 paparazzi photo coverage that brought traction-alopecia attention to her." },
      { label: "Essence — Living with alopecia: Naomi Campbell's story", url: "https://www.essence.com/news/commentary-living-with-alopecia/", description: "Black-press medical and personal commentary." },
      { label: "The Private Clinic — Naomi Campbell's hair-loss horror", url: "https://www.theprivateclinic.co.uk/press-news/naomi-hair-loss-traction-alopecia/", description: "Clinical analysis with photo timeline." },
    ],
    sources: [
      { label: "ABC News — Naomi Campbell hair-weave disaster", url: "https://abcnews.go.com/blogs/entertainment/2012/08/naomi-campbells-hair-weave-disaster" },
      { label: "Essence — Living with alopecia", url: "https://www.essence.com/news/commentary-living-with-alopecia/" },
      { label: "Skin of Color Society — Traction alopecia patient resource", url: "https://skinofcolorsociety.org/discover-patients-public/public-education/traction-alopecia" },
    ],
  },

  "jada-pinkett-smith": {
    slug: "jada-pinkett-smith",
    name: "Jada Pinkett Smith",
    era: "2018 to present",
    disclosure: "alopecia-areata",
    summary:
      "Public alopecia areata diagnosis disclosed on Red Table Talk in 2018 (and prominently discussed in the context of the 2022 Academy Awards incident). Alopecia areata is autoimmune: fundamentally different from pattern loss, and generally NOT a transplant indication. Has shaved her head publicly. Modern treatments include FDA-approved JAK inhibitors (baricitinib 2022, ritlecitinib 2023, deuruxolitinib 2024) for severe cases.",
    observation:
      "Pinkett Smith herself disclosed the condition on her Red Table Talk platform in 2018, and it was prominently and unfortunately publicly discussed in the context of the 2022 Academy Awards incident. Visible patches of hair loss have been documented across multiple public appearances.",
    technique: "Public diagnosis is alopecia areata, an autoimmune condition. Not pattern hair loss and not appropriate for surgical hair restoration in active disease.",
    estimate:
      "Not applicable. Active alopecia areata is treated dermatologically (corticosteroid injections, topical immunotherapy, JAK inhibitors in some cases), not surgically. Surgical restoration could trigger further immune response in unstable disease.",
    notes:
      "Included in this archive specifically to clarify what alopecia areata is and isn't. The condition affects roughly 2% of the population and is genuinely unpredictable. For any patient with patchy (not patterned) hair loss, dermatology consultation is the correct first step, not a hair-restoration surgical consultation.",
    conditionFacts: {
      pattern: "Alopecia areata: autoimmune patchy hair loss.",
      ageOfOnset: "First disclosed publicly on Red Table Talk in 2018 (she was 47); onset was earlier in private.",
      progression: "Initially patchy; progressed to a degree where she shaved her head publicly in 2021 and described it as a relief.",
      medicalContext: "Alopecia areata is autoimmune: the body's T-cells attack hair-follicle stem cells. Peer-reviewed evidence (2018) shows Black and Hispanic women in the US have significantly higher lifetime risk than White women.",
      notable: "Her disclosure has done as much as any celebrity has to mainstream the term \"alopecia areata\", distinct from cosmetic balding.",
    },
    treatmentFacts: {
      confirmed: "Has discussed steroid injections and shaving her head as the practical response. Has not publicly discussed JAK inhibitors specifically.",
      denied: "Has not addressed transplant rumors because alopecia areata is generally not a transplant indication.",
      acknowledgedRegimen: "Stress management; head-covering choices; eventual full embrace via shaving.",
    },
    medicalLiteratureContext:
      "Alopecia areata affects ~2% of the US population at some point. Spontaneous remission occurs in ~50% of mild AA cases within a year; severe cases (alopecia totalis / universalis) are harder to reverse. Since 2022, the FDA has approved three JAK inhibitors for severe AA in adults: baricitinib (Olumiant, June 2022), ritlecitinib (Litfulo, June 2023), and deuruxolitinib (Leqselvi, 2024). About 35–40% of baricitinib patients achieve a SALT score ≤20 by 36 weeks. Hair transplantation is not recommended for active alopecia areata because the autoimmune process continues to attack transplanted follicles.",
    educationalTakeaway:
      "Pinkett Smith's case underscores that not all hair loss is treatable the same way. Alopecia areata is autoimmune and fundamentally different from androgenetic alopecia: a transplant is generally contraindicated, but new oral immunomodulators (JAK inhibitors approved 2022–2024) have changed the prognosis significantly for severe cases. Patients should insist on a precise diagnosis (pattern-based AGA, telogen effluvium, alopecia areata, traction, scarring) before any treatment plan, because the right answer for one is the wrong answer for the others.",
    imageReferences: [
      { label: "CNN Style — Oscars controversy and alopecia struggle", url: "https://www.cnn.com/style/article/jada-pinkett-smith-alopecia-oscars-controversy/index.html", description: "Comprehensive coverage with photos across her hair journey." },
      { label: "Today — Jada Pinkett Smith candid video about alopecia", url: "https://www.today.com/style/celeb-style/jada-pinkett-smith-shares-candid-video-alopecia-are-going-friends-rcna10193", description: "Covers the December 2021 Instagram video showing her bald spot." },
      { label: "CNN Health — What to know about alopecia", url: "https://www.cnn.com/2022/03/29/health/what-is-alopecia-areata-wellness", description: "Medical context." },
    ],
    sources: [
      { label: "CNN Style — Jada Pinkett Smith alopecia coverage", url: "https://www.cnn.com/style/article/jada-pinkett-smith-alopecia-oscars-controversy/index.html" },
      { label: "Today — Pinkett Smith candid alopecia video", url: "https://www.today.com/style/celeb-style/jada-pinkett-smith-shares-candid-video-alopecia-are-going-friends-rcna10193" },
      { label: "NAAF — FDA-approved JAK inhibitors for alopecia areata", url: "https://www.naaf.org/navigation-toolkit/fda-approved-jak-inhibitors/" },
    ],
  },

  "cristiano-ronaldo": {
    slug: "cristiano-ronaldo",
    name: "Cristiano Ronaldo",
    era: "2015 to present",
    disclosure: "speculated",
    summary:
      "Ronaldo himself has never disclosed any personal hair-loss treatment. The actual story is his business: he co-founded Insparya, a Spanish-Portuguese hair-restoration clinic chain (founded 2019; 13+ centers; ~€40M turnover; Spanish authorities reportedly opened a 2023 investigation). Useful case study in why patients should evaluate clinics on credentialed surgeons and case photos, not celebrity ownership.",
    observation:
      "Photographic record across Ronaldo's career shows hairline density that has been described as more consistent than his contemporaries'. He has not personally confirmed a hair-restoration procedure on himself. He IS publicly involved as a co-founder and major investor in Insparya, a Spanish-Portuguese hair-restoration clinic chain (founded 2019, expanded across Europe through 2023+).",
    technique:
      "On Ronaldo himself: speculative. On Insparya: the clinic chain reportedly performs FUE procedures and has expanded across multiple European markets. Spanish authorities reportedly opened a 2023 investigation into the company's clinic operations (per SportBible reporting).",
    estimate: "If a procedure occurred on Ronaldo personally: a conservative approach focused on hairline density. Speculative.",
    notes:
      "Ronaldo's most-documented connection to hair restoration is his business stake in Insparya, not a personal procedure. Patients sometimes conflate the two. The Insparya situation is a useful real-world reminder that celebrity-fronted clinic brands carry their own commercial logic, separate from any individual patient's case.",
    conditionFacts: {
      pattern: "Ronaldo himself has never publicly disclosed any hair-loss condition. Speculation exists about a possible transplant between ~2012 and 2018, but he has neither confirmed nor denied.",
      ageOfOnset: "N/A (no disclosure).",
      progression: "N/A.",
      medicalContext: "N/A.",
      notable: "His business interest (not his own hair) is the meaningful story here.",
    },
    treatmentFacts: {
      confirmed: "Co-founder of Insparya Group with CEO Paulo Ramos. Ronaldo holds ~17% of the Portuguese parent and ~33% of the international entity (per public reporting). Insparya operates 13+ centers across Portugal, Spain, Italy, and the Middle East; ~400 staff; 2023 turnover ~€40M; $107M valuation cited in 2024 reporting.",
      denied: "Ronaldo has not commented on personal use of the clinic's services.",
      acknowledgedRegimen: "N/A. Focus is on his business venture.",
    },
    medicalLiteratureContext:
      "The hair-transplant industry has consolidated rapidly since ~2015, with celebrity-fronted chains becoming a recognizable category. Industry-watch literature (ISHRS practice census, JCD / JCAD reviews) cautions patients that brand prominence doesn't equal surgical quality: outcomes depend on the individual surgeon, graft survival rates, and donor-area planning. Patients should evaluate a clinic on credentialed surgeons and case photos, not celebrity ownership.",
    educationalTakeaway:
      "Ronaldo's Insparya is a useful case study in how not to choose a clinic. A celebrity name on the door does not tell a patient anything about the surgeon who will actually perform the procedure, or about complication rates, or about long-term graft survival. Patients should ask: who is the operating surgeon, what is their FUE / FUT volume per year, what are their ISHRS or local-board credentials, and can the clinic show in-house long-term (3+ year) results from the specific surgeon they'll be assigned to.",
    imageReferences: [
      { label: "Essential Magazine — Insparya Hair Company launches in Marbella", url: "https://www.essentialmagazine.com/insparya-hair-company-marbella/", description: "Clinic-launch editorial coverage." },
      { label: "EssentiallySports — Ronaldo's $107M European venture expands", url: "https://www.essentiallysports.com/soccer-football-news-cristiano-ronaldo-million-european-venture-expands-to-middle-east-to-aid-alopecia-disease-sufferers/", description: "Business coverage of the Insparya group." },
      { label: "Portugal Business News — Ronaldo's hair clinic patent pipeline", url: "https://www.portugalbusinessesnews.com/post/ronaldo-s-hair-clinic-develops-revolutionary-technology", description: "Insparya's R&D pipeline including a patented preventive drug (target launch 2027)." },
    ],
    sources: [
      { label: "Goal.com — Ronaldo's hair-transplant clinic explainer", url: "https://www.goal.com/en/news/cristiano-ronaldo-hair-transplant-clinic-what-is-it-how-much-itll-cost--full-details/1xbwsldzrpmaj1k1fsmys5n09h" },
      { label: "SportBible — Insparya investigation reporting (2023)", url: "https://www.sportbible.com/football/football-news/cristiano-ronaldo-investigation-insparya-medical-clinic-814712-20231103" },
      { label: "Essential Magazine — Insparya hair-company profile", url: "https://www.essentialmagazine.com/insparya-hair-company-marbella/" },
    ],
  },

  "mo-salah": {
    slug: "mo-salah",
    name: "Mo Salah",
    era: "2017 to present",
    disclosure: "speculated",
    summary:
      "Liverpool.com reported in July 2024 that Salah \"appears to confirm\" a hair transplant after a Liverpool FC video showed him with a buzz cut and visible donor-area shedding. By December 2024 the area had visibly regrown. Salah himself has not publicly addressed it. Speculation, not confirmation. Useful case for what early-stage post-FUE recovery looks like in a continuously photographed athlete with curly Afro-textured hair.",
    observation:
      "Liverpool.com reported in July 2024 that Salah \"appears to confirm\" a hair transplant after a Liverpool FC video showed him with a buzz cut and visible donor-area shedding. By December 2024 the area had visibly regrown. Salah himself has not publicly confirmed the procedure on the record, though fan discussion has been widespread.",
    technique:
      "Speculative. The buzz-cut + donor-shedding pattern is consistent with FUE within the prior 8–12 weeks of the July 2024 footage. No mainstream-press primary confirmation from BBC, Sky Sports, or The Athletic.",
    estimate: "If FUE: speculatively 1,500–2,500 grafts targeting hairline density and temple closure. Conservative case for a player in his early 30s.",
    notes:
      "Useful as a public-record case for what early-stage post-FUE recovery looks like in a continuously photographed athlete. Demonstrates the typical 6–8 week visible donor-area regrowth pattern.",
    conditionFacts: {
      pattern: "Mild M-shaped temple recession around Norwood II–III by ~2023–24.",
      ageOfOnset: "Visible by his early 30s.",
      progression: "Buzz cut in summer 2024 revealed temple thinning consistent with shedding phase post-procedure; visible regrowth by late 2024.",
      medicalContext: "Standard early-stage androgenetic alopecia.",
      notable: "His curly Afro-textured hair is part of his on-pitch identity, which may have intensified scrutiny around the visible changes.",
    },
    treatmentFacts: {
      confirmed: "None. Salah has not publicly addressed it.",
      denied: "Has not denied speculation; has continued to display his hair publicly during the regrowth period.",
      acknowledgedRegimen: "None.",
    },
    medicalLiteratureContext:
      "Norwood II–III recession in a man in his early 30s is the textbook population for FUE transplant: donor area is robust, loss is localized to temples and frontal hairline, and graft counts are moderate (1,500–2,500 typical). Combined with finasteride and / or topical minoxidil to stabilize native hair, outcomes at this stage are among the most reliable in hair restoration. Curly Afro-textured hair has favorable transplant characteristics: each graft covers more visual area than straight hair, so density requirements per cm² are lower.",
    educationalTakeaway:
      "Salah is an instructive case for athletic patients with curly or Afro-textured hair: the same coverage can typically be achieved with fewer grafts than for a straight-haired patient, making early-stage transplants efficient. The bigger lesson is one of timing: patients who address Norwood II–III recession early, with surgery plus medical maintenance, rarely need a second large procedure later.",
    imageReferences: [
      { label: "The National — 16 photos that chart Mo Salah's style journey", url: "https://www.thenationalnews.com/lifestyle/fashion/16-photos-that-chart-mo-salah-s-style-journey-the-best-curls-in-the-business-1.1061800", description: "Editorial chronology of his hair from Roma to Liverpool." },
      { label: "Liverpool.com — Mo Salah summer in 10 photos", url: "https://www.liverpool.com/liverpool-fc-news/features/gallery/mohamed-salah-summer-liverpool-icon-29518670", description: "The 2024 summer buzz cut and regrowth period." },
      { label: "Liverpool.com — Salah hair-transplant feature", url: "https://www.liverpool.com/liverpool-fc-news/features/mohamed-salah-hair-transplant-liverpool-29330456", description: "The \"appears to confirm\" coverage." },
    ],
    sources: [
      { label: "Liverpool.com — Salah hair-transplant coverage (July 2024)", url: "https://www.liverpool.com/liverpool-fc-news/features/mohamed-salah-hair-transplant-liverpool-29330456" },
      { label: "Wimpole Clinic — Salah hair transplant timeline", url: "https://wimpoleclinic.com/blog/mohamed-salahs-hair-transplant-photos-results-timeline/" },
      { label: "The National — Salah style journey photos", url: "https://www.thenationalnews.com/lifestyle/fashion/16-photos-that-chart-mo-salah-s-style-journey-the-best-curls-in-the-business-1.1061800" },
    ],
  },

  "daniel-craig": {
    slug: "daniel-craig",
    name: "Daniel Craig",
    era: "2006-2021",
    disclosure: "speculated",
    summary:
      "Mild Norwood II–III recession across the Bond cycle (Casino Royale 2006 → No Time to Die 2021). Style-press has discussed possible scene-specific hairpieces but no confirmed surgical treatment. His grooming team has discussed only texturizing techniques. Useful case for fine-haired patients: fine hair perceives thinning earlier than the actual follicle loss, because each shaft is less optically dense.",
    observation:
      "Across the Bond film cycle (Casino Royale 2006 → No Time to Die 2021), Craig's hair has been the subject of style-press speculation about hairpieces and on-set styling rather than restoration. The 15-year cycle shows fine, recessing hair managed via short textured cuts.",
    technique:
      "Speculative. Style-trade press has consistently treated Craig's Bond hair as fine, recessing, and managed via short cuts and possible hairpieces during specific scenes, not via surgical restoration.",
    estimate: "If a procedure occurred: conservative approach. Speculative.",
    notes:
      "Craig's case is most useful as an example of how on-set hair management (short cuts, possible hairpieces, lighting and angle choices) can sustain a public-figure's hair appearance across decades without surgical intervention.",
    conditionFacts: {
      pattern: "Mild diffuse thinning at the front and crown; M-shaped temple recession. Norwood II–III, very stable.",
      ageOfOnset: "Visible by his early 40s, around the time of Casino Royale (2006).",
      progression: "Slow, mostly stable across his five Bond films (2006–2021).",
      medicalContext: "Standard mild AGA in a fine-haired blond. Fine hair tends to appear thinner sooner because each shaft is less optically dense.",
      notable: "Has never addressed his hairline in interviews.",
    },
    treatmentFacts: {
      confirmed: "None publicly.",
      denied: "Has not made a formal statement either way.",
      acknowledgedRegimen: "Grooming team has discussed texturizing techniques (cutting at varying lengths) to give fine hair more visual depth. Purely styling, not medical.",
    },
    medicalLiteratureContext:
      "Fine-textured Caucasian hair has the lowest cross-sectional density of any major hair type, so the same number of follicles per cm² produces less visual coverage than coarse or textured hair. In dermatology literature, this is why fine-haired patients tend to perceive thinning earlier than friends with coarser hair, even at identical follicle counts. Texturizing cuts and volumizing fiber products are the standard non-medical management.",
    educationalTakeaway:
      "Craig's case is a reminder that perceived thinning in fine-haired patients doesn't always correlate with actual follicle loss. A blond man with fine hair at the same Norwood stage as a Black-haired man with coarse hair will almost always look \"more bald.\" Before pursuing treatment, fine-haired patients benefit from objective follicle counts (trichoscopy) rather than relying on the mirror, and from realistic conversations about how much density can actually be added by transplant in fine hair.",
    imageReferences: [
      { label: "Primer Magazine — The haircut: Daniel Craig", url: "https://www.primermagazine.com/2015/learn/the-haircut-daniel-craig", description: "Close-up editorial photos of his Bond-era cut and styling." },
      { label: "Man For Himself — Daniel Craig fine receding hairstyle", url: "https://manforhimself.com/mens-hairstyles/daniel-craig-fine-receding-hairstyle/", description: "Analysis with photos across his Bond films." },
      { label: "Belgravia Centre — Daniel Craig hair", url: "https://www.belgraviacentre.com/blog/daniel-craig-the-latest-bond-to-go-bald", description: "Clinical photo essay with his hair through the Bond run." },
    ],
    sources: [
      { label: "Primer Magazine — Daniel Craig haircut analysis", url: "https://www.primermagazine.com/2015/learn/the-haircut-daniel-craig" },
      { label: "Man For Himself — Craig fine receding hairstyle", url: "https://manforhimself.com/mens-hairstyles/daniel-craig-fine-receding-hairstyle/" },
      { label: "Belgravia Centre — James Bond and his hair loss", url: "https://www.belgraviacentre.com/blog/james-bond-and-his-hair-loss" },
    ],
  },

  "nicolas-cage": {
    slug: "nicolas-cage",
    name: "Nicolas Cage",
    era: "2005 to present",
    disclosure: "speculated",
    summary:
      "Norwood V–VI hair loss publicly visible in his 2017 airport-video footage, then deliberately appeared with thinning hair for the role of Paul Matthews in 2023's Dream Scenario. Long history of role-specific hairpiece use; no confirmed surgical treatment. Useful case for showing that high-quality wigs and full bald authenticity can coexist: cosmetic options aren't an either/or.",
    observation:
      "Cage's hairline has visibly varied across film roles from 2005 onward. A widely-circulated 2017 airport video showed a clear Norwood-IV pattern; in 2023 he intentionally appeared with visible thinning for the role of Paul Matthews in Dream Scenario, and Today.com ran a feature on his deliberate willingness to appear balding for the part. Style / film press has long noted his apparent willingness to adjust styling and possible hairpieces depending on role.",
    technique:
      "Speculative on any specific procedure. The Dream Scenario coverage explicitly frames his on-screen balding look as a deliberate role choice.",
    estimate: "If a procedure has occurred at any point: conservative FUE focused on the front. Speculative.",
    notes:
      "Cage's case is interesting as a film-craft case more than a restoration case. He has demonstrated comfort appearing publicly with visible thinning when a role calls for it, which is a useful counterpoint to the assumption that all public figures restore.",
    conditionFacts: {
      pattern: "Androgenetic alopecia, eventually reaching late-stage Norwood VI in private.",
      ageOfOnset: "Thinning sides and crown visible from his late 30s into his 40s.",
      progression: "Gradual; cosmetically managed with hairpieces / wigs for film and red-carpet appearances; embraced bald look for 2023's Dream Scenario.",
      medicalContext: "Standard androgenetic alopecia.",
      notable: "Cage has been refreshingly playful about it on screen (Dream Scenario is essentially a film about a bald, unremarkable man becoming famous in dreams).",
    },
    treatmentFacts: {
      confirmed: "Long history of role-specific hairpiece use (visible mismatch in some films); has not publicly confirmed any surgical treatment.",
      denied: "Has not engaged with the speculation.",
      acknowledgedRegimen: "None medical; cosmetic camouflage only.",
    },
    medicalLiteratureContext:
      "Late-stage AGA (Norwood V–VI) candidates for FUE are usually limited by donor capacity, typically 6,000–8,000 lifetime grafts maximum, depending on individual donor density. Patients with this degree of loss who pursue surgery generally accept lower density goals and combine with scalp micropigmentation. For many men in this category, cosmetic options (hairpieces, hair systems) or full acceptance / shaving are more practical choices than surgery.",
    educationalTakeaway:
      "Cage is the rare A-list star who has used both ends of the camouflage spectrum (high-quality wigs for red-carpet appearances and full bald authenticity for character work) without obvious shame. The patient takeaway: cosmetic options for advanced loss aren't an either/or. A patient can use a system or wig for specific occasions (work, weddings) and shave the rest of the time, without committing to either path forever.",
    imageReferences: [
      { label: "Daily Beast — Balding celebs who sprout instant hair", url: "https://www.thedailybeast.com/john-travolta-nicolas-cage-and-more-balding-celebs-who-sprout-instant-hair-photos/", description: "Early editorial photo essay on the appearing/disappearing hair." },
      { label: "Today — Balding Nicolas Cage in Dream Scenario", url: "https://www.today.com/popculture/movies/nicolas-cage-balding-dream-scenario-first-look-rcna98082", description: "2023 TIFF reveal of the deliberately balding role." },
      { label: "Rolling Stone — Dream Scenario review", url: "https://www.rollingstone.com/tv-movies/tv-movie-reviews/dream-scenario-review-nicolas-cage-cancel-culture-ari-aster-tiff-1234821699/", description: "TIFF review with photos." },
    ],
    sources: [
      { label: "Today — Cage's balding look for Dream Scenario", url: "https://www.today.com/popculture/movies/nicolas-cage-balding-dream-scenario-first-look-rcna98082" },
      { label: "Daily Beast — Cage among balding celebs", url: "https://www.thedailybeast.com/john-travolta-nicolas-cage-and-more-balding-celebs-who-sprout-instant-hair-photos/" },
      { label: "IndieWire — Dream Scenario interview", url: "https://www.indiewire.com/features/interviews/dream-scenario-nicolas-cage-beta-male-kristoffer-borgli-1234926145/" },
    ],
  },
};

const allSlugs = Object.keys(profiles);

export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

// Only the slugs listed above are prerendered; any other slug 404s without
// runtime rendering. Setting this explicitly makes the route fully static,
// which is what Cloudflare Pages requires when the route isn't edge-runtime.
export const dynamicParams = false;

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const p = profiles[slug];
    if (!p) return { title: "Celebrity Hair Transplant Analysis | Toronto.Hair" };
    return {
      title: { absolute: `${p.name} Hair Transplant Analysis | Expert Review by Dr. Robert Jones, ABHRS Diplomate` },
      description: `Expert analysis of ${p.name}'s hair restoration: visual evidence, likely technique, estimated grafts. By Dr. Robert Jones, ABHRS Diplomate. (905) 236-1048.`,
      alternates: { canonical: `/resources/celebrity-hair-transplants/${slug}` },
    };
  });
}

export default async function CelebritySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = profiles[slug];
  if (!p) notFound();
  return (
    <CelebrityPage
      name={p.name}
      slug={p.slug}
      era={p.era}
      summary={p.summary}
      observation={p.observation}
      technique={p.technique}
      estimate={p.estimate}
      notes={<p>{p.notes}</p>}
      disclosure={p.disclosure}
      sources={p.sources}
      conditionFacts={p.conditionFacts}
      treatmentFacts={p.treatmentFacts}
      medicalLiteratureContext={p.medicalLiteratureContext}
      educationalTakeaway={p.educationalTakeaway}
      imageReferences={p.imageReferences}
    />
  );
}
