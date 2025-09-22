import Image from 'next/image';
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'The Ultimate Guide to Keyword Research in 2024',
    excerpt:
      'Discover the tools and techniques that will dominate keyword strategy this year and beyond.',
    imageId: 'blog-1',
  },
  {
    title: 'Why Your Business Needs a Content Marketing Strategy',
    excerpt:
      'Content is king, but strategy is queen. Learn how to build a content plan that converts.',
    imageId: 'blog-2',
  },
  {
    title: 'Decoding Google\'s Latest Algorithm Update',
    excerpt:
      'We break down the latest changes from Google and what they mean for your website\'s ranking.',
    imageId: 'blog-3',
  },
];

const Blog = () => {
  return (
    <Section id="blog">
      <SectionHeading>From Our Blog</SectionHeading>
      <SectionSubheading>
        Stay updated with the latest trends, tips, and insights in the world of
        SEO and digital marketing.
      </SectionSubheading>
      <div className="grid md:grid-cols-3 gap-8">
        {blogPosts.map((post) => {
          const image = PlaceHolderImages.find((img) => img.id === post.imageId)!;
          return (
            <Card
              key={post.title}
              className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-video relative">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
              <CardContent className="flex-1 p-6">
                <h3 className="font-headline text-xl font-semibold mb-2 text-primary">
                  {post.title}
                </h3>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="link" className="p-0 h-auto">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};

export default Blog;
