import { Hero } from "@/components/Hero";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { About } from "@/components/About";
import { Schedule } from "@/components/Schedule";
import { VideosGrid } from "@/components/VideosGrid";
import { Playlists } from "@/components/Playlists";
import { AnalyticsPanel } from "@/components/AnalyticsPanel";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { ContactSocial } from "@/components/ContactSocial";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCarousel />
      <About />
      <Schedule />
      <VideosGrid />
      <Playlists />
      <AnalyticsPanel />
      <Testimonials />
      <Newsletter />
      <ContactSocial />
    </>
  );
}
