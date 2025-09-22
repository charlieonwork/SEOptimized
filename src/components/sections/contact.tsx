'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm, type ContactFormState } from '@/app/actions';
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from '@/components/layout/section-wrapper';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Send } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full"
      size="lg"
      variant="default"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Send Message
        </>
      )}
    </Button>
  );
}

const Contact = () => {
  const initialState: ContactFormState = { message: '', success: false };
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Message Sent!',
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
      // Don't toast validation errors, they are displayed inline
    } else if (state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Section id="contact" className="bg-primary text-primary-foreground">
      <SectionHeading className="text-primary-foreground">
        Ready to Grow?
      </SectionHeading>
      <SectionSubheading className="text-primary-foreground/80">
        Let's talk about your project. Fill out the form below, and I'll get
        back to you within 24 hours to schedule a free consultation.
      </SectionSubheading>
      <Card className="max-w-2xl mx-auto bg-background text-foreground">
        <CardContent className="p-6 md:p-8">
          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your Name" required />
                {state.errors?.name && (
                  <p className="text-sm text-destructive">
                    {state.errors.name[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
                {state.errors?.email && (
                  <p className="text-sm text-destructive">
                    {state.errors.email[0]}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website (Optional)</Label>
              <Input
                id="website"
                name="website"
                placeholder="https://yourwebsite.com"
              />
              {state.errors?.website && (
                <p className="text-sm text-destructive">
                  {state.errors.website[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">How can I help you?</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell me about your project and your goals..."
                rows={5}
                required
              />
              {state.errors?.message && (
                <p className="text-sm text-destructive">
                  {state.errors.message[0]}
                </p>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </Section>
  );
};

export default Contact;
