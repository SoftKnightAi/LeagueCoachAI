const pillars = [
  {
    id: "learn",
    title: "Learn the game",
    subtitle: "Learning Center",
    description:
      "A structured path from absolute zero: what League of Legends is, Summoner's Rift, the five roles, champions, minions, turrets, gold and items, Dragon and Baron, team fights, vision, and winning strategies.",
    points: [
      "10 interactive lessons, ordered from basics to strategy",
      "A short quiz after every lesson to confirm understanding",
      "A chatbot that answers questions like \u201cWhat is CS?\u201d or \u201cWhen should I kill Dragon?\u201d",
      "Answers grounded in trusted sources, cited, not invented",
    ],
  },
  {
    id: "analyze",
    title: "Analyze your performance",
    subtitle: "Match Analytics",
    description:
      "Enter your Riot ID and we pull your match history from the Riot Games API. The dashboard goes beyond raw numbers and looks for patterns in how you actually play.",
    points: [
      "Win/loss rate, KDA, CS per minute, gold per minute, vision score",
      "Performance broken down by champion and by role",
      "Last 10 games compared against your own history",
      "Pattern detection, not just charts: \u201cYour CS drops in games you lose\u201d",
    ],
  },
  {
    id: "coach",
    title: "Meet your AI coach",
    subtitle: "AI Gaming Coach",
    description:
      "The coach combines the game knowledge base with your real match data and turns it into a concrete plan for your next games.",
    points: [
      "Diagnoses your biggest weakness, backed by your own stats",
      "A step-by-step improvement plan, not vague advice",
      "Recommends the exact next lesson that fixes your flaw",
      "Ask it anything: \u201cWhy am I losing?\u201d, \u201cWhich champion should I practice?\u201d",
    ],
  },
];

const pipeline = [
  {
    step: "01",
    title: "Enter your Riot ID",
    description:
      "One input: GameName#TAG. We resolve your account through the Riot API.",
  },
  {
    step: "02",
    title: "We fetch your matches",
    description:
      "Your recent match history and detailed per-game data are pulled and processed.",
  },
  {
    step: "03",
    title: "Analytics find the patterns",
    description:
      "The engine computes your KPIs and compares winning games to losing ones.",
  },
  {
    step: "04",
    title: "The coach tells you what's next",
    description:
      "You get a personalized weakness report, practice plan, and next lesson.",
  },
];

const stats = [
  { value: "10", label: "interactive lessons from zero to strategy" },
  { value: "8+", label: "performance metrics tracked per match" },
  { value: "165+", label: "champions with live patch data" },
  { value: "1", label: "input needed from you: your Riot ID" },
];

const dataSources = [
  { name: "Riot Games API", use: "Your account and match history" },
  { name: "Data Dragon", use: "Champions, items, abilities, artwork" },
  { name: "League Wiki", use: "Rules, mechanics, and concepts" },
];

export default function Home() {
  return (
    <main className="min-h-full bg-[#0a1428] text-[#e8e6e3]">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-[#c8a25c]/20 bg-[#0a1428]/90 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#c8a25c]/60 bg-[#0a1428] font-serif text-lg font-bold text-[#c8a25c]">
              L
            </span>
            <span className="font-serif text-lg font-semibold tracking-wide text-[#f0e6d2]">
              League Coach AI
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-[#a09b8c] md:flex">
            <a href="#learn" className="transition hover:text-[#f0e6d2]">
              Learn
            </a>
            <a href="#analyze" className="transition hover:text-[#f0e6d2]">
              Analyze
            </a>
            <a href="#coach" className="transition hover:text-[#f0e6d2]">
              AI Coach
            </a>
          </div>
          <a
            href="#cta"
            className="rounded-md border border-[#c8a25c] bg-[#c8a25c] px-4 py-2 text-sm font-semibold text-[#0a1428] transition hover:bg-[#d9b76a]"
          >
            Analyze my games
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,162,92,0.15),transparent_60%)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-28 text-center md:py-36">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c8a25c]/40 px-4 py-1.5 text-xs tracking-widest text-[#c8a25c] uppercase">
            Learn &middot; Analyze &middot; Improve
          </p>
          <h1 className="max-w-3xl font-serif text-5xl leading-tight font-bold text-[#f0e6d2] md:text-7xl">
            It doesn&apos;t just say you lost.
            <span className="block text-[#c8a25c]">
              It shows you why.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#a09b8c]">
            League Coach AI is an AI gaming coach for League of Legends. It
            teaches you the game from zero, analyzes your real match history,
            and turns your weaknesses into a plan for your next win.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#cta"
              className="rounded-md bg-[#c8a25c] px-8 py-3.5 font-semibold text-[#0a1428] shadow-[0_0_30px_rgba(200,162,92,0.35)] transition hover:bg-[#d9b76a]"
            >
              Analyze my games
            </a>
            <a
              href="#learn"
              className="rounded-md border border-[#3c3a50] px-8 py-3.5 font-semibold text-[#f0e6d2] transition hover:border-[#c8a25c]/60"
            >
              Start learning
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[#c8a25c]/20 bg-[#081128]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-14 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.value} className="text-center">
              <p className="font-serif text-4xl font-bold text-[#c8a25c]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-[#a09b8c]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three pillars */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-bold text-[#f0e6d2]">
            One app, three jobs
          </h2>
          <p className="mt-4 text-[#a09b8c]">
            Learn the game, analyze your matches, and get coached on what to
            fix next. Each pillar feeds the next.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="flex flex-col rounded-xl border border-[#1e2c4a] bg-[#0d1b33]/70 p-8 transition hover:border-[#c8a25c]/50 hover:bg-[#0d1b33]"
            >
              <p className="text-xs tracking-widest text-[#c8a25c] uppercase">
                {pillar.subtitle}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#f0e6d2]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a09b8c]">
                {pillar.description}
              </p>
              <ul className="mt-5 space-y-3">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#e8e6e3]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c8a25c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="leading-relaxed text-[#a09b8c]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-6 font-serif text-6xl font-bold text-[#c8a25c]/15">
                {String(index + 1).padStart(2, "0")}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Pipeline */}
      <section id="how" className="border-y border-[#c8a25c]/20 bg-[#081128]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl font-bold text-[#f0e6d2]">
              From Riot ID to improvement plan
            </h2>
            <p className="mt-4 text-[#a09b8c]">
              The same pipeline runs for a beginner and a Diamond player.
            </p>
          </div>
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((item) => (
              <li
                key={item.step}
                className="relative rounded-xl border border-[#1e2c4a] bg-[#0d1b33]/70 p-8"
              >
                <span className="font-serif text-5xl font-bold text-[#c8a25c]/30">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#f0e6d2]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a09b8c]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Data sources */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl font-bold text-[#f0e6d2]">
              Built on trusted data
            </h2>
            <p className="mt-4 leading-relaxed text-[#a09b8c]">
              Coaching is only as good as the data behind it. Lessons and
              chatbot answers are grounded in documented sources, and your
              analytics come straight from the official Riot Games API.
            </p>
          </div>
          <ul className="space-y-4">
            {dataSources.map((source) => (
              <li
                key={source.name}
                className="flex flex-col gap-1 rounded-xl border border-[#1e2c4a] bg-[#0d1b33]/70 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-semibold text-[#f0e6d2]">
                  {source.name}
                </span>
                <span className="text-sm text-[#a09b8c]">{source.use}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-[#c8a25c]/40 bg-gradient-to-b from-[#10203f] to-[#0a1428] p-12 text-center md:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,162,92,0.15),transparent_70%)]"
          />
          <h2 className="relative font-serif text-4xl font-bold text-[#f0e6d2] md:text-5xl">
            Your next win starts with your last loss
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[#a09b8c]">
            Enter your Riot ID and get your first performance report free. No
            credit card, no downloads.
          </p>
          <form
            className="relative mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            action="#"
          >
            <input
              type="text"
              required
              placeholder="GameName#TAG"
              className="w-full rounded-md border border-[#3c3a50] bg-[#0a1428] px-4 py-3 text-[#f0e6d2] placeholder:text-[#5d6470] focus:border-[#c8a25c] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-[#c8a25c] px-6 py-3 font-semibold text-[#0a1428] transition hover:bg-[#d9b76a]"
            >
              Analyze me
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e2c4a] bg-[#081128]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-[#5d6470] md:flex-row">
          <p>&copy; 2026 League Coach AI</p>
          <p>
            Not affiliated with or endorsed by Riot Games. League of Legends is
            a trademark of Riot Games, Inc.
          </p>
        </div>
      </footer>
    </main>
  );
}
