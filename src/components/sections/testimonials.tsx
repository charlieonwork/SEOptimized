import Image from 'next/image';
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    quote:
      'Our organic traffic has seen a phenomenal increase since we started working with SEOptimized. Their expertise is unmatched, and the results speak for themselves.',
    name: 'Jane Doe',
    title: 'CEO, E-commerce Innovators',
    avatarId: 'avatar-1',
  },
  {
    quote:
      'The team at SEOptimized is not only professional but also incredibly insightful. They helped us target keywords we hadn\'t even thought of, leading to a significant boost in qualified leads.',
    name: 'John Smith',
    title: 'Marketing Director, SaaS Solutions Inc.',
    avatarId: 'avatar-2',
  },
  {
    quote:
      'Working with them was a game-changer for our local business. We are now the top-ranked service in our area, and our phone hasn\'t stopped ringing. Highly recommended!',
    name: 'Emily White',
    title: 'Owner, Local Services Co.',
    avatarId: 'avatar-3',
  },
];

const Testimonials = () => {
  return (
    <Section id="testimonials" className="bg-secondary">
      <SectionHeading>What Our Clients Say</SectionHeading>
      <SectionSubheading>
        We're proud to have happy clients. Here's what some of them have to say
        about their experience working with us.
      </SectionSubheading>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full max-w-4xl mx-auto"
      >
        <CarouselContent>
          {testimonials.map((testimonial, index) => {
            const avatar = PlaceHolderImages.find(
              (img) => img.id === testimonial.avatarId
            )!;
            return (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <p className="text-lg italic text-foreground mb-6">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage
                            src={avatar.imageUrl}
                            alt={avatar.description}
                            data-ai-hint={avatar.imageHint}
                          />
                          <AvatarFallback>
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold font-headline text-primary">
                            {testimonial.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.title}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </Section>
  );
};

export default Testimonials;
