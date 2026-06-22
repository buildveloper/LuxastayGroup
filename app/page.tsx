import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OurStory from "./components/OurStory";
import Industries from "./components/Industries";
import Vision from "./components/Vision";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-burgundy-primary overflow-hidden">
      <Navbar />
      <Hero />
      <OurStory />
      <Industries />
      <Vision />
      <Contact />
      <Footer />
    </main>
  );
}
