
'use server';

import {
  generateSeoOptimizedBlogPostIdeas,
} from '@/ai/flows/generate-seo-optimized-blog-post-ideas';
import { z } from 'zod';

// AI Suggester Action
const AiSchema = z.object({
  sampleText: z.string().min(10, {
    message: 'Please enter a topic or text with at least 10 characters.',
  }),
});

export type AiFormState = {
  message: string;
  ideas?: string[];
  errors?: {
    sampleText?: string[];
  };
};

export async function getBlogSuggestions(
  prevState: AiFormState,
  formData: FormData
): Promise<AiFormState> {
  const validatedFields = AiSchema.safeParse({
    sampleText: formData.get('sampleText'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please fix the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateSeoOptimizedBlogPostIdeas({
      sampleText: validatedFields.data.sampleText,
    });

    if (result.blogPostIdeas && result.blogPostIdeas.length > 0) {
      return { message: 'success', ideas: result.blogPostIdeas };
    } else {
      return {
        message: 'No ideas could be generated. Try a different topic.',
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred on the server. Please try again later.',
    };
  }
}

// Contact Form Action
const ContactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  website: z
    .string()
    .url({ message: 'Please enter a valid URL.' })
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' }),
});

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    website?: string[];
    message?: string[];
  };
  success?: boolean;
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = ContactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    website: formData.get('website'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please fix the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Simulate sending data
  console.log('Form data submitted:', validatedFields.data);
  await new Promise((res) => setTimeout(res, 1000));

  return {
    message: "Thank you for your message! We'll get back to you soon.",
    success: true,
  };
}
