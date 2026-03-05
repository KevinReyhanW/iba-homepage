import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import UseCases from '@/components/UseCases';
import InteractiveDemo from '@/components/InteractiveDemo';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <UseCases />
      <InteractiveDemo />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
