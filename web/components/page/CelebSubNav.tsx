import Link from "next/link";

type CelebNavItem = { slug: string; name: string; tag: string };

const ALL_CELEBS: CelebNavItem[] = [
  { slug: "wayne-rooney", name: "Wayne Rooney", tag: "Confirmed FUE × 2" },
  { slug: "joe-rogan", name: "Joe Rogan", tag: "Confirmed FUT × 3" },
  { slug: "andre-agassi", name: "Andre Agassi", tag: "Hairpiece, then bald" },
  { slug: "matthew-mcconaughey", name: "Matthew McConaughey", tag: "Denied transplant" },
  { slug: "john-travolta", name: "John Travolta", tag: "Hairpiece, then bald" },
  { slug: "jude-law", name: "Jude Law", tag: "Chose not to restore" },
  { slug: "drake", name: "Drake", tag: "COVID telogen effluvium" },
  { slug: "the-weeknd", name: "The Weeknd", tag: "Styling, not loss" },
  { slug: "tyra-banks", name: "Tyra Banks", tag: "Stress-induced shedding" },
  { slug: "ariana-grande", name: "Ariana Grande", tag: "Bleach + traction damage" },
  { slug: "keira-knightley", name: "Keira Knightley", tag: "Dye damage, recovered" },
  { slug: "naomi-campbell", name: "Naomi Campbell", tag: "Traction alopecia" },
  { slug: "jada-pinkett-smith", name: "Jada Pinkett Smith", tag: "Alopecia areata" },
  { slug: "jeff-bezos", name: "Jeff Bezos", tag: "Natural regrowth (2025)" },
  { slug: "cristiano-ronaldo", name: "Cristiano Ronaldo", tag: "Insparya clinic chain" },
  { slug: "mo-salah", name: "Mo Salah", tag: "Speculated FUE 2024" },
  { slug: "daniel-craig", name: "Daniel Craig", tag: "Fine hair, no treatment" },
  { slug: "nicolas-cage", name: "Nicolas Cage", tag: "Hairpieces, role-based" },
];

export function CelebSubNav({ currentSlug }: { currentSlug: string }) {
  return (
    <section aria-label="Celebrity case index" className="celeb-grid-nav">
      <div className="celeb-grid-nav-inner">
        <div className="celeb-grid-nav-header">
          <div className="celeb-grid-nav-eyebrow">
            <span className="num">Index</span>
            <span className="line" aria-hidden="true" />
            <span>{ALL_CELEBS.length} cases · Jump to any</span>
          </div>
        </div>
        <ul className="celeb-grid-nav-list">
          {ALL_CELEBS.map((c) => {
            const isActive = c.slug === currentSlug;
            return (
              <li key={c.slug}>
                <Link
                  href={`/resources/celebrity-hair-transplants/${c.slug}`}
                  className={`celeb-grid-nav-card${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="celeb-grid-nav-name">{c.name}</span>
                  <span className="celeb-grid-nav-tag">{c.tag}</span>
                  {isActive ? <span className="celeb-grid-nav-active-dot" aria-hidden="true" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
