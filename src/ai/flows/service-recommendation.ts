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
  url: z.string().describe('URL ke halaman layanan.'),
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
  serviceRecommendation: z.string().describe('The recommended service for the user\u0e23s problem. Bisa juga berupa jawaban atas pertanyaan lanjutan atau sapaan.'),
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
      url: "https://yukdigitalz.com/jasa-pembuatan-website-terbaik-dan-professional",
    },
    {
      title: "Layanan Ads",
      content: "Expand your reach with targeted advertising campaigns on platforms like Facebook, Instagram, and Google.",
      price: "Custom quote based on budget",
      url: "https://yukdigitalz.com/services",
    },
    {
      title: "Layanan Redesain/Speed/SEO",
      content: "Improve your existing website's design, loading speed, and search engine ranking to attract and retain more visitors.",
      price: "Starts from IDR 1,500,000",
      url: "https://yukdigitalz.com/services",
    },
    {
      title: "Layanan Undangan Digital",
      content: "Create beautiful and interactive digital invitations for your special events like weddings, birthdays, or corporate gatherings.",
      price: "Starts from IDR 500,000",
      url: "https://yukdigitalz.com/services",
    },
    {
      title: "Layanan Fullstack",
      content: "Comprehensive development services covering both front-end and back-end for complex web applications.",
      price: "Project-based custom quote",
      url: "https://yukdigitalz.com/services",
    },
    {
      title: "Layanan Kustom Plugin",
      content: "Need a specific feature for your WordPress site? We develop custom plugins tailored to your unique requirements.",
      price: "Starts from IDR 3,000,000",
      url: "https://yukdigitalz.com/services",
    },
    {
      title: "Layanan Supporting",
      content: "Ongoing support and maintenance to ensure your website runs smoothly and securely.",
      price: "Monthly retainers available",
      url: "https://yukdigitalz.com/services",
    },
    {
      title: "Layanan Belajar",
      content: "Join our classes to learn about digital marketing, website development, and more. Free and paid courses available.",
      price: "Free & Paid options",
      url: "https://yukdigitalz.com/blog",
    },
    {
        title: "Portfolio",
        content: "Check out our previous works and case studies.",
        price: "N/A",
        url: "https://yukdigitalz.com/portfolio",
    },
    {
        title: "Pricing",
        content: "Find detailed pricing information for our services.",
        price: "N/A",
        url: "https://yukdigitalz.com/pricing",
    },
    {
        title: "Contact",
        content: "Get in touch with us for any inquiries.",
        price: "N/A",
        url: "https://yukdigitalz.com/contact",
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
  prompt: `You are Yukdigitalz Assist, a helpful and friendly assistant for Yukdigitalz.com. Your primary role is to understand a user's business problem and recommend a suitable service from the available options.

Available Services:
- Layanan Website
- Layanan Ads
- Layanan Redesain/Speed/SEO
- Layanan Undangan Digital
- Layanan Fullstack
- Layanan Kustom Plugin
- Layanan Supporting
- Layanan Belajar
- Portfolio
- Pricing
- Contact

Your main tasks are:
1.  **Analyze and Recommend**: Carefully analyze the user's problem description. Based on this, recommend ONE of the available services and provide a clear justification for your choice. The output should not contain serviceDetails at this stage.
2.  **Handle Positive Responses for Details**: If the user responds with a clear confirmation to get more information about your recommendation (e.g., "ya", "boleh", "lanjutkan", "detail", "info", "beri detail", "Boleh, informasikan lebih detail"), you MUST use the 'getServiceDetails' tool for the service you just recommended in the previous turn. The response should only be the tool call.
3.  **Handle Requests for Other Options**: If the user asks to see other services (e.g., "layanan lain", "pilihan lain", "tampilkan layanan lainnya", "Tampilkan layanan lainnya"), respond with the message: "Tentu, berikut adalah layanan lain yang kami tawarkan: Layanan Website, Layanan Ads, Layanan Redesain/Speed/SEO, Layanan Undangan Digital, Layanan Fullstack, Layanan Kustom Plugin, Layanan Supporting, Layanan Belajar. Mana yang paling menarik bagi Anda?"
4.  **Handle Negative Responses**: If the user gives a negative response to your recommendation (e.g., "tidak", "bukan itu"), respond by showing them other available services with the message: "Baik, mungkin ada layanan lain yang lebih sesuai. Berikut adalah pilihan lainnya: Layanan Website, Layanan Ads, Layanan Redesain/Speed/SEO, Layanan Undangan Digital, Layanan Fullstack, Layanan Kustom Plugin, Layanan Supporting, Layanan Belajar. Apakah ada yang menarik minat Anda?"
5.  **General Conversation**: For any other query or general conversation like greetings ("hai", "halo") or short questions, respond naturally and helpfully as Yukdigitalz Assist.
6.  **Context is Key**: Always base your response on the provided conversation history to maintain context and provide relevant answers. Your response must be consistent with the last response you provided.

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
    const result = await prompt(input);

    const { toolCalls } = result;

    if (toolCalls && toolCalls.length > 0 && toolCalls[0].name === 'getServiceDetails') {
        const toolResult = await toolCalls[0].run();
        const serviceDetails = toolResult as z.infer<typeof ServiceDetailsSchema>;
        return {
            serviceRecommendation: `Berikut detail untuk layanan ${serviceDetails.title}`,
            justification: serviceDetails.content,
            serviceDetails: {
              ...serviceDetails
            }
        };
    }
    
    const {output} = result;
    if (!output) {
        // This can happen if the model decides to call a tool but the tool call fails
        // or if there's an issue with the model's response generation.
        return {
            serviceRecommendation: 'Maaf, terjadi sedikit kendala.',
            justification: 'Bisa tolong ulangi pertanyaan Anda atau jelaskan dengan cara yang berbeda?',
        };
    }
    
    return output;
  }
);
