import Image from "next/image";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#services", label: "Services" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#societies", label: "For Societies" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/careers", label: "Careers" },
      { href: "/express-interest", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "tel:+919990950025", label: "+91 99909 50025" },
      { href: "tel:+911204253203", label: "0120-4253203" },
      { href: "mailto:help@getloopr.in", label: "help@getloopr.in" },
    ],
  },
];

export function Footer() {
  return (
    <div className="border-t-2 border-gold bg-footer-bg px-6 py-12 text-muted-lighter md:px-16">
      <div className="mx-auto flex max-w-[1360px] flex-wrap justify-between gap-8">
        <div>
          <Image src="/logo-light.png" alt="Loopr" width={845} height={309} className="h-10 w-auto" />
          <div className="mt-3 text-[13px] text-footer-muted">
            We clean. You drive.
          </div>
        </div>
        <div className="flex flex-wrap gap-14 text-sm">
          {columns.map((col) => (
            <div key={col.title}>
              <div className="mb-2.5 font-bold text-white">{col.title}</div>
              <div className="flex flex-col gap-1.5 text-footer-muted">
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-footer-muted hover:text-gold"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-9 max-w-[1360px] border-t border-white/8 pt-6 text-center text-[12.5px] text-footer-muted-dark">
        © 2026 Loopr. We clean. You drive.
      </div>
    </div>
  );
}
