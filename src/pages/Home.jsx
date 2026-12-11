import Hero from "../sections/Hero.jsx";
import Ticker from "../sections/Ticker.jsx";
import ServicesIndex from "../sections/ServicesIndex.jsx";
import TouchMap from "../sections/TouchMap.jsx";
import LooksGrid from "../sections/LooksGrid.jsx";
import Atelier from "../sections/Atelier.jsx";
import Team from "../sections/Team.jsx";
import Ritual from "../sections/Ritual.jsx";
import Bridal from "../sections/Bridal.jsx";
import Reviews from "../sections/Reviews.jsx";
import VisitStrip from "../sections/VisitStrip.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <ServicesIndex />
      <TouchMap />
      <LooksGrid />
      <Atelier />
      <Team />
      <Ritual />
      <Bridal />
      <Reviews />
      <VisitStrip />
    </>
  );
}
