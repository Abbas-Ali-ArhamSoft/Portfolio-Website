import Hero from "../components/Hero";
import TickerSection from "../components/TickerSection";
import FeaturedProjects from "../components/FeaturedProjects";

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <TickerSection />
      <FeaturedProjects />
    </div>
  );
}
