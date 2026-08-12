import { HeroVideo } from "./components/HeroVideo";
import raxOnboarding from "../imports/work/rax-onboarding.png";
import raxListing from "../imports/work/rax-listing.png";
import raxBorrow from "../imports/work/rax-borrow.png";

const mono = { fontFamily: "'Space Mono', monospace" };

/* ─────────────────────────────────────────────────────────────
   CASE STUDIES — edit this array. `image` can be a real import
   (e.g. import raxCover from "../imports/rax-cover.webp") or left
   undefined, in which case a starfield placeholder is drawn.
   ───────────────────────────────────────────────────────────── */
const WORK: {
    id: string;
    name: string;
    org: string;
    blurb: string;
    href: string;
    image?: string;
}[] = [
        {
            id: "rax-borrow",
            name: "Seamless rentals",
            org: "Rax · 3 screens → 1",
            blurb:
                "Collapsed address, order summary and payment into a single review step, and surfaced every borrow period and price on the item page instead of hiding them behind taps.",
            href: "https://rohitsinghux.myportfolio.com/rax-borrow",
            image: raxBorrow,
        },
        {
            id: "rax-add-listing",
            name: "Simplifying listings",
            org: "Rax · A/B tested",
            blurb:
                "Consolidated a fragmented flow onto one page and made borrow-period pricing transparent. A/B testing picked the winner; a tight timeline forced a smarter, simpler version of it.",
            href: "https://rohitsinghux.myportfolio.com/rax-add-listing",
            image: raxListing,
        },
        {
            id: "rax-onboarding",
            name: "Transforming onboarding",
            org: "Rax · 8 screens → 3",
            blurb:
                "Cut a bloated signup to three screens and replaced the upfront tour with contextual guidance — plus a migration path that kept returning users from hitting a login wall.",
            href: "https://rohitsinghux.myportfolio.com/rax-onboarding",
            image: raxOnboarding,
        },
    ];

function Star({ size = 12, color = "#44dfbd" }: { size?: number; color?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8L6 0Z" fill={color} />
        </svg>
    );
}

function WorkCard({ item }: { item: (typeof WORK)[number] }) {
    return (
        <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col overflow-hidden rounded-xl border border-[#1e2440]
        bg-[#0c0e14]/70 transition-colors duration-300 hover:border-[#44dfbd]/50
        focus:outline-none focus-visible:ring-2 focus-visible:ring-[#44dfbd]"
            style={mono}
        >
            {/* cover */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0a0c12]">
                {item.image ? (
                    <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500
              group-hover:scale-[1.04]"
                    />
                ) : (
                    /* placeholder until a real cover is dropped in */
                    <div className="flex h-full w-full items-center justify-center"
                        style={{
                            background:
                                "radial-gradient(120% 90% at 30% 10%, #1b2340 0%, #0d1120 55%, #080a10 100%)",
                        }}>
                        <span className="text-[10px] tracking-[0.28em] text-[#4a5170]">
                            ADD COVER
                        </span>
                    </div>
                )}
            </div>

            {/* meta */}
            <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="text-[11px] tracking-[0.22em] text-[#ffd27a]">
                    {item.org.toUpperCase()}
                </span>
                <h3 className="text-lg leading-snug tracking-[0.04em] text-white">
                    {item.name}
                </h3>
                <p className="text-[13px] leading-relaxed tracking-[0.03em] text-[#8188ac]">
                    {item.blurb}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-2 text-[11px] tracking-[0.18em]
          text-[#8188ac] transition-colors duration-200 group-hover:text-[#44dfbd]">
                    VIEW CASE STUDY
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
            </div>
        </a>
    );
}

export interface LandingPageProps {
    /** Called when the visitor chooses to enter the constellation résumé. */
    onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
    return (
        <div className="min-h-screen w-full bg-[#07080c] text-white" style={mono}>
            {/* ── HERO ─────────────────────────────────────────────── */}
            <section className="relative flex min-h-screen w-full items-center overflow-hidden">
                {/*<DriftingSky dim={0.55} parallax={1} sweepDegrees={6} driftSeconds={220} />*/}
                <HeroVideo scrim={0.9} copySide="bottom" />
                {/* keeps the lower third readable over bright Milky Way */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 z-[1]"
                    style={{ background: "linear-gradient(to top, #07080c 4%, rgba(7,8,12,0.55) 45%, transparent 100%)" }} />

                <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
                    <div className="flex items-center gap-3">
                        <Star size={11} color="#ffd27a" />
                        <span className="text-[11px] tracking-[0.3em] text-[#44dfbd] sm:text-xs">
                            AN INTERACTIVE RÉSUMÉ
                        </span>
                    </div>

                    <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-[0.12em]
            sm:text-6xl lg:text-7xl">
                        ROHIT SINGH
                    </h1>

                    <p className="mt-7 max-w-2xl text-sm leading-loose tracking-[0.05em]
            text-[#c3c8dd] sm:text-base">
                        I'm an amateur astrophotographer, so I built my résumé as a night sky. Five constellations, five sections — pan across and open whichever one you want.
                    </p>
                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <button
                            onClick={onEnter}
                            className="group relative inline-flex items-center justify-center gap-2.5
                overflow-hidden rounded-full bg-[#44dfbd] px-7 py-3.5 text-xs
                tracking-[0.18em] text-[#04120e] transition-transform duration-200
                hover:scale-[1.03] cursor-pointer
                focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <span
                                aria-hidden
                                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12
                  bg-white/35 blur-[6px] motion-reduce:hidden"
                                style={{ animation: "sky-sweep 4.5s ease-in-out infinite" }}
                            />
                            <Star size={11} color="#04120e" />
                            <span className="relative">EXPLORE THE SKY</span>
                        </button>

                        <a href="https://www.linkedin.com/in/rohitsinghux/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full
                border border-[#2b3350] bg-white/[0.04] px-7 py-3.5 text-xs
                tracking-[0.18em] text-[#c3c8dd] transition-colors duration-200
                hover:border-[#44dfbd]/70 hover:text-white
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#44dfbd]"
                        >
                            VIEW MY LINKEDIN
                        </a>
                    </div>
                    <p className="mt-6 flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#5c6485]">
                        <span aria-hidden className="animate-bounce">↓</span>
                        SCROLL DOWN TO SEE MY RECENT WORK
                    </p>
                </div>
            </section>

            {/* ── WORK ─────────────────────────────────────────────── */}
            <section id="work" className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-4 pb-24 sm:px-10">
                <div className="flex items-center gap-3">
                    <span className="text-[11px] tracking-[0.3em] text-[#44dfbd]">RECENT WORK</span>
                    <span className="h-px flex-1 bg-[#1e2440]" />
                </div>
                <p className="mt-4 max-w-2xl text-[13px] leading-relaxed tracking-[0.04em] text-[#8188ac]">
                    Some of my recent case studies. Each opens in a new tab on my portfolio site.
                </p>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {WORK.map((item) => (
                        <WorkCard key={item.id} item={item} />
                    ))}
                </div>

                <a
                    href="https://rohitsinghux.myportfolio.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 inline-flex items-center gap-2 text-[11px] tracking-[0.18em]
            text-[#8188ac] transition-colors hover:text-[#44dfbd]
            focus:outline-none focus-visible:underline"
                >
                    FULL PORTFOLIO
                    <span>→</span>
                </a>
            </section>

            {/* ── FOOTER ───────────────────────────────────────────── */}
            <footer className="relative z-10 border-t border-[#141824]">
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row
          sm:items-center sm:justify-between sm:px-10">
                    <div className="flex flex-col gap-2">
                        <span className="text-[11px] tracking-[0.22em] text-[#8188ac]">
                            LET&apos;S TALK
                        </span>
                        <a
                            href="mailto:rohit.roshu79@gmail.com"
                            className="text-sm tracking-[0.08em] text-white transition-colors
                hover:text-[#44dfbd] focus:outline-none focus-visible:underline"
                        >
                            rohit.roshu79@gmail.com
                        </a>
                    </div>

                    <button
                        onClick={onEnter}
                        className="group inline-flex items-center gap-2.5 self-start rounded-full
              border border-[#2b3350] px-6 py-3 text-[11px] tracking-[0.18em]
              text-[#8188ac] transition-colors duration-200 hover:border-[#44dfbd]/70
              hover:text-white focus:outline-none focus-visible:ring-2
              focus-visible:ring-[#44dfbd] cursor-pointer sm:self-auto"
                    >
                        <Star size={10} />
                        EXPLORE THE SKY
                    </button>
                </div>
            </footer>
        </div>
    );
}