import Hero from '@/components/home/Hero';
import QuickAbout from '@/components/home/QuickAbout';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  return (
    <>
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <QuickAbout />
      </section>
      <section id="projects">
        <FeaturedProjects />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </>
  );
}
