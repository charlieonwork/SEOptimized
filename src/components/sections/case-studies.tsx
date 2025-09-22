import Image from 'next/image';
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { TrendingUp } from 'lucide-react';

const caseStudies = [
  {
    client: 'E-commerce Innovators',
    title: 'Boosting Organic Traffic by 300% in 6 Months',
    description:
      'By implementing a comprehensive on-page and technical SEO strategy, we tripled organic traffic and increased online sales by 150%.',
    tags: ['On-Page SEO', 'Technical SEO', 'E-commerce'],
    imageId: 'case-study-1',
    metric: '+300% Organic Traffic',
  },
  {
    client: 'SaaS Solutions Inc.',
    title: 'Achieving #1 Rankings for High-Competition Keywords',
    description:
      'A targeted link-building and content marketing campaign propelled our client to the top of SERPs for their most valuable keywords.',
    tags: ['Link Building', 'Content Marketing', 'SaaS'],
    imageId: 'case-study-2',
    metric: '#1 Keyword Rankings',
  },
  {
    client: 'Local Services Co.',
    title: 'Dominating Local Search and Driving Foot Traffic',
    description:
      'We optimized their Google Business Profile and built local citations, resulting in a 200% increase in local map pack visibility.',
    tags: ['Local SEO', 'GMB Optimization'],
    imageId: 'case-study-3',
    metric: '+200% Map Pack Visibility',
  },
];

const CaseStudies = () => {
  return (
    <Section id="case-studies" className="bg-secondary">
      <SectionHeading>Proven Results</SectionHeading>
      <SectionSubheading>
        We don't just talk about results, we deliver them. Explore our success
        stories and see the impact we've made.
      </SectionSubheading>
      <div className="grid md:grid-cols-3 gap-8">
        {caseStudies.map((study) => {
          const image = PlaceHolderImages.find((img) => img.id === study.imageId)!;
          return (
            <Card
              key={study.title}
              className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="p-0">
                <div className="aspect-video relative">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col">
                <p className="text-sm font-medium text-accent mb-1">
                  {study.client}
                </p>
                <h3 className="font-headline text-xl font-semibold mb-3 text-primary flex-1">
                  {study.title}
                </h3>
                <div className="flex items-center gap-2 text-primary font-bold mb-4">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <span>{study.metric}</span>
                </div>
                <p className="text-muted-foreground mb-4 text-sm flex-1">
                  {study.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};

export default CaseStudies;
