import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { TrustMarquee } from "@/components/landing/TrustMarquee";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Services } from "@/components/landing/Services";
import { Pricing } from "@/components/landing/Pricing";
import { WhyLoopr } from "@/components/landing/WhyLoopr";
import { Expectations } from "@/components/landing/Expectations";
import { Brands } from "@/components/landing/Brands";
import { ForSocieties } from "@/components/landing/ForSocieties";
import { Faq } from "@/components/landing/Faq";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1600px] overflow-hidden">
      <Nav />
      <Hero />
      <TrustMarquee />
      <HowItWorks />
      <Services />
      <Pricing />
      <WhyLoopr />
      <Brands />
      <ForSocieties />
      <Expectations />
      <Faq />
      <Footer />
    </div>
  );
}
