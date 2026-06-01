import ParticleCanvas from '@/components/ParticleCanvas';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ResearchSection from '@/components/ResearchSection';
import DevSection from '@/components/DevSection';
import LinksSection from '@/components/LinksSection';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-animated overflow-x-hidden">
      {/* Fixed particle layer */}
      <ParticleCanvas />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ResearchSection />
      <DevSection />
      <LinksSection />
    </main>
  );
}
