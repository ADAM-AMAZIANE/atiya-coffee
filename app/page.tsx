import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Story from "../components/Story";
import DiscoverGrid from "../components/DiscoverGrid";
import MenuPreview from "../components/MenuPreview";
import FlowerBar from "../components/FlowerBar";
import LoyaltyBand from "../components/LoyaltyBand";
import InstagramBand from "../components/InstagramBand";
import Gallery from "../components/Gallery";
import Voices from "../components/Voices";
import VisitCard from "../components/VisitCard";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Story />
      <DiscoverGrid />
      <MenuPreview />
      <FlowerBar />
      <LoyaltyBand />
      <InstagramBand />
      <Gallery />
      <Voices />
      <VisitCard />
    </>
  );
}
