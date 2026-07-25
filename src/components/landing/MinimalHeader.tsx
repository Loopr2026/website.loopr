import Image from "next/image";
import Link from "next/link";

export function MinimalHeader() {
  return (
    <div className="flex items-center px-6 py-5 md:px-16">
      <Link href="/" className="flex items-center">
        <Image src="/logo-dark.png" alt="Loopr" width={845} height={309} className="h-9 w-auto" priority />
      </Link>
    </div>
  );
}
