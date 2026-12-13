"use client";

import { useEffect, useState } from "react";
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
import CallBar from "../components/CallBar";
import Footer from "../components/Footer";

export default function Page() {
  /**
   * First visit this session → full preloader + unhurried hero reveal.
   * Repeat visits / reduced motion → `fastStart` skips the intro entirely.
   */
  const [fastStart, setFastStart] = useState(false);
  useEffect(() => {
    try {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const seen = sessionStorage.getItem("atiya-preloaded") === "1";
      if (!reduce) sessionStorage.setItem("atiya-preloaded", "1");
      if (reduce || seen) setFastStart(true);
    } catch {
      /* storage unavailable — keep the full intro */
    }
  }, []);

  return (
    <>
      <SmoothScroll />
      <Preloader onDone={() => {}} skip={fastStart} />
      <Cursor />
      <div className="grain" aria-hidden />

      <Nav fast={fastStart} />
      <main>
        <Hero fast={fastStart} />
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

      <CallBar />
    </>
  );
}
