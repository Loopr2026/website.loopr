import Image from "next/image";

export function ForSocieties() {
  return (
    <div id="societies" className="scroll-mt-20 bg-gold text-ink">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 py-14 md:grid-cols-2 md:px-16 md:py-20">
        <div>
          <span className="text-[14px] font-bold uppercase tracking-wide text-ink">
            For societies
          </span>
          <h2 className="mt-2.5 font-serif text-[24px] md:text-[26px]">
            Bring organized car care to your gate.
          </h2>
          <p className="mt-3.5 text-[#3A2E0E]">
            Partner with your RWA — vetted vendors, insured work, one point of
            contact for the whole community.
          </p>
          <a
            href="/express-interest"
            className="mt-5.5 inline-flex rounded-full bg-ink px-6.5 py-3.5 text-sm font-bold text-gold"
          >
            Partner with us
          </a>
        </div>
        <Image
          src="/society-entrance.jpg"
          alt="Gated society entrance with organized car care signage"
          width={3904}
          height={1088}
          className="h-[280px] w-full rounded-3xl object-cover"
        />
      </div>
    </div>
  );
}
