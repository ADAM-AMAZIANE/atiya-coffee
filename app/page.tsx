"use client";

import SmoothScroll from "../components/SmoothScroll";
import Cursor from "../components/Cursor";
import Preloader from "../components/Preloader";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Story from "../components/Story";
import Menu from "../components/Menu";
import FlowerBar from "../components/FlowerBar";
import Gallery from "../components/Gallery";
import Voices from "../components/Voices";
import Visit from "../components/Visit";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Preloader onDone={() => {}} />
      <Cursor />
      <div className="grain" aria-hidden />

      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Menu />
        <Marquee alt />
        <FlowerBar />
        <Gallery />
        <Voices />
        <Visit />
        <Footer />
      </main>
    </>
  );
}
