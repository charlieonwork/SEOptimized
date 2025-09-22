import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type SectionWrapperProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children }: SectionWrapperProps) {
  return (
    <section id={id} className={cn('py-16 md:py-24', className)}>
      <div className="container mx-auto px-4 md:px-6">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  children: ReactNode;
  className?: string;
};

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        'text-3xl md:text-4xl font-headline font-bold text-center text-primary mb-4',
        className
      )}
    >
      {children}
    </h2>
  );
}

export function SectionSubheading({ children, className }: SectionHeadingProps) {
  return (
    <p
      className={cn(
        'text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12',
        className
      )}
    >
      {children}
    </p>
  );
}
