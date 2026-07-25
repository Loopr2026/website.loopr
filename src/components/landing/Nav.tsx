import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#societies", label: "For Societies" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-5 md:px-16 bg-white/92 backdrop-blur-sm border-b border-ink/8">
      <a href="#hero" className="flex items-center">
        <Image src="/logo-dark.png" alt="Loopr" width={845} height={309} className="h-12 w-auto" priority />
      </a>
      <div className="hidden md:flex gap-8">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-sm font-semibold text-body-dark hover:text-gold transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
      <div className="flex gap-3.5 items-center">
        <Link
          href="/express-interest"
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-gold whitespace-nowrap"
        >
          Get Early Access →
        </Link>
      </div>
    </div>
  );
}
