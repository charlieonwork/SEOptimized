import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-secondary py-24 md:py-32 lg:py-48 text-center">
      <div
        className="absolute inset-0 bg-grid-slate-900/[0.04] [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0))]"></div>
      <div className="container mx-auto px-4 md:px-6 relative">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary">
          Elevate Your Search Rankings.
          <br />
          <span className="text-accent">Drive Organic Growth.</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Specialized SEO strategies that deliver tangible results. We turn
          clicks into customers and propel your business to the forefront of
          search engines.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#contact">
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#case-studies">View Case Studies</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
