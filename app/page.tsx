import CTAHighlight from "./components/CTAHighlight";
import FAQ from "./components/FAQ";
import FinalOffer from "./components/FinalOffer";
import ForWho from "./components/ForWho";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ModulesCarousel from "./components/ModulesCarousel";
import SocialProof from "./components/SocialProof";
import ValueAnchoring from "./components/ValueAnchoring";
import WhatYouReceive from "./components/WhatYouReceive";
import WhyDifferent from "./components/WhyDifferent";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Header />
      <Hero />
      <WhatYouReceive />
      <ModulesCarousel />
      <CTAHighlight />
      <ForWho />
      <WhyDifferent />
      <SocialProof />
      <ValueAnchoring />
      <FinalOffer />
      <FAQ />
    </main>
  );
}
