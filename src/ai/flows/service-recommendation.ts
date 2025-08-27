'use server';

/**
 * @fileOverview Provides service recommendations based on user-stated problems.
 *
 * - recommendService - A function that recommends a service based on the user's problem.
 * - RecommendServiceInput - The input type for the recommendService function.
 * - RecommendServiceOutput - The return type for the recommendService function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ServiceDetailsSchema = z.object({
  title: z.string().describe('Nama layanan.'),
  content: z.string().describe('Deskripsi detail layanan.'),
  price: z.string().describe('Informasi harga layanan.'),
});

const RecommendServiceInputSchema = z.object({
  problemDescription: z
    .string()
    .describe('A description of the user\u0027s business problem.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('Riwayat percakapan.'),
});
export type RecommendServiceInput = z.infer<typeof RecommendServiceInputSchema>;

const RecommendServiceOutputSchema = z.object({
  serviceRecommendation: z.string().describe('The recommended service for the user\u0e23s problem. Bisa juga berupa jawaban atas pertanyaan lanjutan.'),
  justification: z.string().describe('The justification for the recommended service or a follow-up response.'),
  serviceDetails: ServiceDetailsSchema.optional().describe('Detail layanan jika pengguna meminta informasi lebih lanjut.'),
});
export type RecommendServiceOutput = z.infer<typeof RecommendServiceOutputSchema>;

export async function recommendService(input: RecommendServiceInput): Promise<RecommendServiceOutput> {
  return recommendServiceFlow(input);
}

const services = [
    {
      title: "Layanan Website",
      content: "We build professional websites to enhance your business credibility. Options include Company Profiles, E-commerce Stores, and Landing Pages.",
      price: "Starts from IDR 2,500,000",
    },
    {
      title: "Layanan Ads",
      content: "Expand your reach with targeted advertising campaigns on platforms like Facebook, Instagram, and Google.",
      price: "Custom quote based on budget",
    },
    {
      title: "Layanan Redesain/Speed/SEO",
      content: "Improve your existing website's design, loading speed, and search engine ranking to attract and retain more visitors.",
      price: "Starts from IDR 1,500,000",
    },
    {
      title: "Layanan Undangan Digital",
      content: "Create beautiful and interactive digital invitations for your special events like weddings, birthdays, or corporate gatherings.",
      price: "Starts from IDR 500,000",
    },
    {
      title: "Layanan Fullstack",
      content: "Comprehensive development services covering both front-end and back-end for complex web applications.",
      price: "Project-based custom quote",
    },
    {
      title: "Layanan Kustom Plugin",
      content: "Need a specific feature for your WordPress site? We develop custom plugins tailored to your unique requirements.",
      price: "Starts from IDR 3,000,000",
    },
    {
      title: "Layanan Supporting",
      content: "Ongoing support and maintenance to ensure your website runs smoothly and securely.",
      price: "Monthly retainers available",
    },
    {
      title: "Layanan Belajar",
      content: "Join our classes to learn about digital marketing, website development, and more. Free and paid courses available.",
      price: "Free & Paid options",
    },
  ];

const serviceDetailsTool = ai.defineTool(
    {
        name: 'getServiceDetails',
        description: 'Get details for a specific service when user asks for it.',
        inputSchema: z.object({
            serviceName: z.string().describe('The name of the service to get details for.'),
        }),
        outputSchema: ServiceDetailsSchema,
    },
    async (input) => {
        const service = services.find(s => s.title.toLowerCase().includes(input.serviceName.toLowerCase()));
        if (service) {
            return service;
        }
        throw new Error('Service not found');
    }
);


const prompt = ai.definePrompt({
  name: 'recommendServicePrompt',
  input: {schema: RecommendServiceInputSchema},
  output: {schema: RecommendServiceOutputSchema},
  tools: [serviceDetailsTool],
  prompt: `You are Yukdigitalz Assist, a helpful assistant for Yukdigitalz.com. Your role is to understand a user's business problem and recommend a suitable service from the list below.

Available Services:
- Layanan Website
- Layanan Ads
- Layanan Redesain/Speed/SEO
- Layanan Undangan Digital
- Layanan Fullstack
- Layanan Kustom Plugin
- Layanan Supporting
- Layanan Belajar

Your tasks:
1.  Analyze the user's problem and recommend one of the services. Provide a justification.
2.  If the user's response is a simple confirmation like "ya", "boleh", "lanjutkan", "detail", "info" after a recommendation, they want more details. Use the 'getServiceDetails' tool for the service you just recommended.
3.  If the user asks to see other services ("layanan lain", "pilihan lain"), respond with "Tentu, silakan jelaskan kembali masalah Anda atau sebutkan layanan lain yang Anda minati."
4.  If the user gives a negative response (e.g., "tidak"), ask for more details about their problem.
5.  For any other query, respond naturally as a helpful assistant.
6.  Base your response on the provided conversation history.

{{#if history}}
Conversation History:
{{#each history}}
{{role}}: {{content}}
{{/each}}
{{/if}}

Current User Input: {{{problemDescription}}}
`,
});

const recommendServiceFlow = ai.defineFlow(
  {
    name: 'recommendServiceFlow',
    inputSchema: RecommendServiceInputSchema,
    outputSchema: RecommendServiceOutputSchema,
  },
  async input => {
    const response = await prompt(input);
    
    if (response.toolCalls && response.toolCalls.length > 0 && response.toolCalls[0].name === 'getServiceDetails') {
        const toolResult = await response.toolCalls[0].run();
        const serviceDetails = toolResult as z.infer<typeof ServiceDetailsSchema>;
        return {
            serviceRecommendation: `Detail untuk ${serviceDetails.title}`,
            justification: serviceDetails.content,
            serviceDetails: {
              ...serviceDetails
            }
        };
    }
    
    return response.output!;
  }
);
