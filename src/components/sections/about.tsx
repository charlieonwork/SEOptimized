import Image from 'next/image';
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const About = () => {
  const consultantImage = PlaceHolderImages.find(
    (img) => img.id === 'consultant-image'
  )!;

  return (
    <Section id="about" className="bg-secondary">
      <SectionHeading>About Me</SectionHeading>
      <SectionSubheading>
        Your dedicated partner in navigating the digital landscape.
      </SectionSubheading>
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg mx-auto max-w-sm md:max-w-none">
            <Image
              src={consultantImage.imageUrl}
              alt={consultantImage.description}
              fill
              className="object-cover"
              data-ai-hint={consultantImage.imageHint}
            />
          </div>
        </div>
        <div className="md:col-span-3 space-y-6">
          <h3 className="font-headline text-2xl font-semibold text-primary">
            A Passion for Performance and Growth
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            With over a decade of experience in digital marketing, I specialize
            in creating data-driven SEO strategies that deliver measurable
            results. My approach is holistic, combining technical expertise with
            creative content marketing to build a powerful online presence for
            my clients. I believe in transparency, collaboration, and a
            relentless pursuit of excellence.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My journey started with a simple fascination for how search engines
            work, and it has evolved into a career dedicated to helping
            businesses thrive in a competitive online world. Whether you're a
            startup looking to make your mark or an established brand aiming for
            greater visibility, I'm here to guide you to the top of the search
            results.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;
