import Image from "next/image";

const brands = [
  { name: "3M", src: "/brands/3m.jpg" },
  { name: "Chemical Guys", src: "/brands/chemical-guys.jpg" },
  { name: "Gtechniq", src: "/brands/gtechniq.png" },
  { name: "Meguiar's", src: "/brands/meguiars.png" },
  { name: "Turtle Wax", src: "/brands/turtle-wax.png" },
];

export function Brands() {
  return (
    <div className="bg-sand text-center">
      <div className="mx-auto max-w-[1360px] px-6 py-14 md:px-16 md:py-20">
        <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
          Materials
        </span>
        <h2 className="mt-2.5 font-serif text-[26px] md:text-[30px]">
          We only use brands we&rsquo;d trust on our own cars.
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-body">
          Premium, industry-leading products — never diluted, never generic.
        </p>
        <div className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5 md:gap-8">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex h-[84px] items-center justify-center rounded-[10px] bg-white p-4 md:h-24"
            >
              <Image
                src={brand.src}
                alt={brand.name}
                width={300}
                height={300}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
