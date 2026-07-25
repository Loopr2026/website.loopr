const societies = [
  "Mahagun Mascot",
  "Assotech",
  "Supertech",
  "Gardenia Square",
  "Gaur City",
  "Paramount Symphony",
  "+ More",
];

export function TrustMarquee() {
  return (
    <div className="overflow-hidden border-b border-ink/8 bg-sand py-7">
      <div className="mx-auto mb-4 flex max-w-[1360px] items-center gap-8 px-6 md:px-16">
        <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          Trusted inside
        </span>
        <div className="h-px flex-1 bg-ink/10" />
      </div>
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[0, 1].map((rep) => (
          <div key={rep} className="flex gap-12 pr-12">
            {societies.map((s) => (
              <span key={`${rep}-${s}`} className="font-serif text-xl text-muted">
                {s}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
