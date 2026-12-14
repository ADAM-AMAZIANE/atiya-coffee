import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import MenuPreview from "../components/MenuPreview";
import Discover from "../components/Discover";
import FlowerBar from "../components/FlowerBar";
import Gallery from "../components/Gallery";
import Voices from "../components/Voices";
import VisitCard from "../components/VisitCard";

/**
 * Final homepage structure (7 blocks after the hero):
 *   01 Our favourites → 02 Discover Atiya → 03 The flower corner →
 *   04 The gallery → 05 What people say → 06 Visit us
 * The old Story / "More than just coffee" / "Your moment at Atiya" /
 * "Made to be tagged" sections were merged into Discover Atiya and the
 * gallery intro — the page tells one story instead of five.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <MenuPreview />
      <Discover />
      <FlowerBar />
      <Gallery />
      <Voices />
      <VisitCard />
    </>
  );
}
