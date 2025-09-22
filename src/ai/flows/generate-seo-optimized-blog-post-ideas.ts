'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating SEO-optimized blog post ideas and titles.
 *
 * - generateSeoOptimizedBlogPostIdeas - An async function that takes a sample text or topic idea and returns a list of blog post ideas.
 * - GenerateSeoOptimizedBlogPostIdeasInput - The input type for the generateSeoOptimizedBlogPostIdeas function.
 * - GenerateSeoOptimizedBlogPostIdeasOutput - The output type for the generateSeoOptimizedBlogPostIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSeoOptimizedBlogPostIdeasInputSchema = z.object({
  sampleText: z
    .string()
    .describe(
      'A sample text or topic idea to generate SEO-optimized blog post ideas from.'
    ),
});
export type GenerateSeoOptimizedBlogPostIdeasInput = z.infer<
  typeof GenerateSeoOptimizedBlogPostIdeasInputSchema
>;

const GenerateSeoOptimizedBlogPostIdeasOutputSchema = z.object({
  blogPostIdeas: z
    .array(z.string())
    .describe(
      'A list of SEO-optimized blog post ideas and titles with long-tail keywords.'
    ),
});
export type GenerateSeoOptimizedBlogPostIdeasOutput = z.infer<
  typeof GenerateSeoOptimizedBlogPostIdeasOutputSchema
>;

export async function generateSeoOptimizedBlogPostIdeas(
  input: GenerateSeoOptimizedBlogPostIdeasInput
): Promise<GenerateSeoOptimizedBlogPostIdeasOutput> {
  return generateSeoOptimizedBlogPostIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSeoOptimizedBlogPostIdeasPrompt',
  input: {schema: GenerateSeoOptimizedBlogPostIdeasInputSchema},
  output: {schema: GenerateSeoOptimizedBlogPostIdeasOutputSchema},
  prompt: `You are an SEO expert. Generate a list of SEO-optimized blog post ideas and titles with long-tail keywords based on the following sample text. These titles should be very likely to attract organic traffic and improve search engine ranking.

Sample Text: {{{sampleText}}}

Blog Post Ideas:`,
});

const generateSeoOptimizedBlogPostIdeasFlow = ai.defineFlow(
  {
    name: 'generateSeoOptimizedBlogPostIdeasFlow',
    inputSchema: GenerateSeoOptimizedBlogPostIdeasInputSchema,
    outputSchema: GenerateSeoOptimizedBlogPostIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
