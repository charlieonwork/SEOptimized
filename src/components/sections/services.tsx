import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Search,
  FileText,
  Link,
  Wrench,
  MapPin,
  Megaphone,
} from 'lucide-react';

const services = [
  {
    icon: <Search className="h-8 w-8 text-accent" />,
    title: 'Keyword Research',
    description:
      'In-depth analysis to find the most valuable keywords your customers are searching for.',
  },
  {
    icon: <FileText className="h-8 w-8 text-accent" />,
    title: 'On-Page SEO',
    description:
      'Optimizing every element of your pages to rank higher and earn more relevant traffic.',
  },
  {
    icon: <Link className="h-8 w-8 text-accent" />,
    title: 'Link Building',
    description:
      'Building a portfolio of high-quality backlinks to establish authority and trust.',
  },
  {
    icon: <Wrench className="h-8 w-8 text-accent" />,
    title: 'Technical SEO',
    description:
      'Ensuring your website\'s technical foundation is solid for crawlers and users alike.',
  },
  {
    icon: <MapPin className="h-8 w-8 text-accent" />,
    title: 'Local SEO',
    description:
      'Boosting your visibility in local search results to attract customers in your area.',
  },
  {
    icon: <Megaphone className="h-8 w-8 text-accent" />,
    title: 'Content Marketing',
    description:
      'Creating and promoting valuable content that attracts, engages, and converts your audience.',
  },
];

const Services = () => {
  return (
    <Section id="services">
      <SectionHeading>Our Core Services</SectionHeading>
      <SectionSubheading>
        A complete suite of SEO services designed to increase your visibility,
        drive traffic, and boost your bottom line.
      </SectionSubheading>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Card
            key={service.title}
            className="text-center hover:shadow-md transition-shadow duration-300"
          >
            <CardHeader className="items-center gap-4">
              {service.icon}
              <CardTitle className="font-headline text-xl text-primary">
                {service.title}
              </CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default Services;
