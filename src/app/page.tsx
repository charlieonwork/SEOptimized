import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import CaseStudies from '@/components/sections/case-studies';
import Testimonials from '@/components/sections/testimonials';
import AiContentSuggester from '@/components/sections/ai-content-suggester';
import Blog from '@/components/sections/blog';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <CaseStudies />
        <Testimonials />
        <Blog />
        <AiContentSuggester />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
