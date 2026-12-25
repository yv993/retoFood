import Hero from "@/components/sections/Hero";
import OnThePass from "@/components/sections/OnThePass";
import BurgerBuilder from "@/components/sections/BurgerBuilder";
import GrillFilm from "@/components/sections/GrillFilm";
import RestOfMenu from "@/components/sections/RestOfMenu";
import KitchenStrip from "@/components/sections/KitchenStrip";
import Visit from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <OnThePass />
      <BurgerBuilder />
      <GrillFilm />
      <RestOfMenu />
      <KitchenStrip />
      <Visit />
    </>
  );
}
