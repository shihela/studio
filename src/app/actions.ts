'use server';

import { recommendService, type RecommendServiceOutput } from '@/ai/flows/service-recommendation';
import { z } from 'zod';

const schema = z.object({
  problemDescription: z.string().min(1, { message: 'Please describe your problem.' }),
  history: z.string().optional(),
});

export type FormState = {
    message: string;
    data?: RecommendServiceOutput;
    success: boolean;
};

type ChatHistory = {
  role: 'user' | 'model';
  content: string;
}[];

export async function getRecommendation(formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    problemDescription: formData.get('problemDescription'),
    history: formData.get('history'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.problemDescription?.[0] || "Invalid input.",
      success: false,
    };
  }
  
  const history: ChatHistory = validatedFields.data.history ? JSON.parse(validatedFields.data.history) : [];

  try {
    const result = await recommendService({ 
        problemDescription: validatedFields.data.problemDescription,
        history: history
    });
    return { message: "Here's our recommendation:", data: result, success: true };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { message: `An error occurred while getting the recommendation: ${errorMessage}`, success: false };
  }
}
