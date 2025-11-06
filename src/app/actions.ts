'use server';

import { suggestRelevantLinks, type SuggestRelevantLinksInput, type SuggestRelevantLinksOutput } from '@/ai/flows/suggest-relevant-links';
import { z } from 'zod';

const SuggestRelevantLinksFormSchema = z.object({
  profileDescription: z.string().min(10, { message: "Profile description must be at least 10 characters." }),
  recentContent: z.string().min(10, { message: "Recent content must be at least 10 characters." }),
  userGoals: z.string().min(10, { message: "User goals must be at least 10 characters." }),
  exampleLinks: z.string().optional(),
});

export type FormState = {
  message: string;
  links?: SuggestRelevantLinksOutput;
  errors?: {
    profileDescription?: string[];
    recentContent?: string[];
    userGoals?: string[];
    exampleLinks?: string[];
  }
}

export async function getAiSuggestions(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = SuggestRelevantLinksFormSchema.safeParse({
    profileDescription: formData.get('profileDescription'),
    recentContent: formData.get('recentContent'),
    userGoals: formData.get('userGoals'),
    exampleLinks: formData.get('exampleLinks'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed. Please check your inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: SuggestRelevantLinksInput = validatedFields.data;
    const suggestions = await suggestRelevantLinks(input);
    
    if (suggestions && suggestions.length > 0) {
      return { message: 'success', links: suggestions };
    } else {
      return { message: 'No suggestions found. Try refining your inputs.' };
    }
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred while generating suggestions. Please try again later.' };
  }
}
