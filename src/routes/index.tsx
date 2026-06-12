import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fresh Cuts Golf — Save on Gear, Trips & More" },
      { name: "description", content: "The 3 best golf offers worth checking first. Hand-picked for golfers who actually play." },
      { property: "og:title", content: "Fresh Cuts Golf — Save on Gear, Trips & More" },
      { property: "og:description", content: "The 3 best golf offers worth checking first. Hand-picked for golfers who actually play." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const OFFERS = [
  {
    id: "taylormade",
    title: "TaylorMade Golf",
    description: "Clubs, gear, and golf essentials from one of the most trusted names in the game.",
    buttonText: "Shop TaylorMade",
    image: "/images/offer-taylormade.jpg",
    href: "https://sovrn.co/15c3q8y",
  },
  {
    id: "primevideo",
    title: "Prime Video",
    description: "Stream live golf, major tournaments, and more — free for 30 days with Prime Video.",
    buttonText: "Start 30-day free trial",
    image: "/images/offer-primevideo.jpg",
    href: "https://www.amazon.com/b?node=2858778011&tag=freshcutsgolf-20",
  },
  {
    id: "audible",
    title: "Audible — 30 Days Free",
    description: "Listen to top golf audiobooks like Tiger Woods' The 1997 Masters — free with your Audible trial.",
    buttonText: "Start 30-day free trial",
    image: "/images/offer-audible.jpg",
    href: "#",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-4 sm:px-8">
          <span className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Fresh Cuts Golf
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        {/* Hero */}
        <section className="text-center">
          <h1 className="text-[1.65rem] font-bold leading-tight tracking-tight text-foreground sm:text-4xl sm:leading-tight">
            Save money on golf gear, trips, and more
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
            The 3 golf offers worth checking first — picked for golfers who actually play.
          </p>
        </section>

        {/* Offer Cards */}
        <section className="mt-10 sm:mt-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {OFFERS.map((offer) => (
              <a
                key={offer.id}
                href={offer.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow duration-200 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                    width={1024}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {offer.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {offer.description}
                  </p>
                  <span className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3.5 text-center text-base font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-dark active:bg-brand-dark sm:py-4 sm:text-lg">
                    {offer.buttonText}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Disclosure */}
        <section className="mt-10 text-center sm:mt-14">
          <p className="mx-auto max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Some links may be affiliate links, which means Fresh Cuts Golf may earn a commission at no extra cost to you.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 sm:flex-row sm:px-8">
          <span className="text-sm font-medium text-foreground">Fresh Cuts Golf</span>
          <span className="text-sm text-muted-foreground">@freshcutsgolf</span>
        </div>
      </footer>
    </div>
  );
}
