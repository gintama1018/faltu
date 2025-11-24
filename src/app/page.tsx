import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Gallery />
      <Contact />

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/10">
        <p>&copy; {new Date().getFullYear()} Content Creator. All rights reserved.</p>
      </footer>
    </main>
  );
}
