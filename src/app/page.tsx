import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MusicSection from "@/components/MusicSection";
import GallerySection from "@/components/GallerySection";
import VideosSection from "@/components/VideosSection";
import TheorySection from "@/components/TheorySection";
import PressSection from "@/components/PressSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MusicSection />
      <GallerySection />
      <VideosSection />
      <TheorySection />
      <PressSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
