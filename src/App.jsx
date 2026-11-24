import { useEffect, useState } from "react";
import { layers } from "./data/layers";
import CloudScene from "./three/CloudScene";
import TopNav from "./components/layout/TopNav";
import Hud from "./components/layout/Hud";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import LayerSection from "./components/sections/LayerSection";
import Journey from "./components/sections/Journey";
import Projects from "./components/sections/Projects";
import Credentials from "./components/sections/Credentials";
import Contact from "./components/sections/Contact";

export default function App() {
  const [hud, setHud] = useState({ layer: "overview", blocked: 0 });
  const [inJourney, setInJourney] = useState(false);

  /* the HUD is hidden while the road/journey is on screen */
  useEffect(() => {
    document.documentElement.classList.toggle("in-journey", inJourney);
  }, [inJourney]);

  return (
    <>
      <CloudScene onHud={setHud} onJourneyChange={setInJourney} />
      <div className="veil" aria-hidden="true" />
      <TopNav />
      <main>
        <Hero />
        {layers.map((layer) => (
          <LayerSection key={layer.id} layer={layer} />
        ))}
        <Journey />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <Hud layer={hud.layer} blocked={hud.blocked} />
    </>
  );
}
