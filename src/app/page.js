import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-gold-500 selection:text-black">
      <Navbar />
      <Hero />
      <Gallery />
      <Contact />
    </main>
  );
}
