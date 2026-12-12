import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Challenge, Benefits, Intelligence, Steps, Footer } from "@/components/sections";
import { Features } from "@/components/features";
import { Connect } from "@/components/connect";
import { Quotes } from "@/components/quotes";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { SmoothScroll } from "@/components/smooth-scroll";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Challenge />
        <Benefits />
        <Features />
        <Intelligence />
        <Connect />
        <Quotes />
        <Pricing />
        <Faq />
        <Steps />
      </main>
      <Footer />
    </>
  );
}
