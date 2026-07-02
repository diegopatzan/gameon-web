import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { RoomsBento } from "@/components/landing/RoomsBento";
import { About } from "@/components/landing/About";
import { FAQ } from "@/components/landing/FAQ";
import { Location } from "@/components/landing/Location";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <RoomsBento />
      <About />
      <FAQ />
      <Location />
      <Footer />
    </main>
  );
}
