'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { getBlogSuggestions, type AiFormState } from '@/app/actions';
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, Loader2, AlertCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Ideas...
        </>
      ) : (
        <>
          <Lightbulb className="mr-2 h-4 w-4" />
          Generate Ideas
        </>
      )}
    </Button>
  );
}

const AiContentSuggester = () => {
  const initialState: AiFormState = { message: '' };
  const [state, formAction] = useFormState(getBlogSuggestions, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      if (!state.errors) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message,
        });
      }
    }
    if (state.message === 'success') {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <Section id="ai-suggester" className="bg-primary/5">
      <SectionHeading>AI-Powered Content Suggestions</SectionHeading>
      <SectionSubheading>
        Enter a topic or a sample of your writing to get SEO-optimized blog post
        ideas and titles, complete with long-tail keywords.
      </SectionSubheading>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6">
          <form ref={formRef} action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Textarea
                name="sampleText"
                placeholder="e.g., 'The benefits of sustainable farming for small communities...'"
                rows={5}
                required
                className="bg-background"
              />
              {state.errors?.sampleText && (
                <p className="text-sm text-destructive">
                  {state.errors.sampleText[0]}
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>

          {state.ideas && state.ideas.length > 0 && (
            <div className="mt-8 space-y-4">
              <h3 className="font-headline text-xl font-semibold text-primary">
                Here are some ideas for you:
              </h3>
              <ul className="space-y-3">
                {state.ideas.map((idea, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-3 bg-background rounded-md border"
                  >
                    <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <span className="text-foreground">{idea}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </Section>
  );
};

export default AiContentSuggester;
