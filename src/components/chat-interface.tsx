'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RecommendationTool } from './recommendation-tool';
import { Bot, MessageCircle } from 'lucide-react';
import { Separator } from './ui/separator';

export function ChatInterface() {
  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl shadow-primary/5">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-3">
            <Bot className="h-9 w-9 text-primary" />
            <CardTitle className="text-4xl font-headline font-bold">Yukdigitalz Assist</CardTitle>
        </div>
        <CardDescription className="text-md pt-1">
            Hello! I'm your professional and friendly virtual assistant. How can I help you today?
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[250px] px-4 md:px-6">
        <RecommendationTool />
      </CardContent>
      <Separator />
      <CardFooter className="flex-col items-start gap-2 p-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            <span>Can't find what you're looking for?</span>
        </div>
        <p>
            For more specific questions, feel free to contact our team directly via {' '}
            <a href="https://wa.me/62895392850909" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline-offset-2 hover:underline">WhatsApp</a> or {' '}
            <a href="mailto:support@yukdigitalz.com" className="font-semibold text-accent underline-offset-2 hover:underline">Email</a>.
        </p>
      </CardFooter>
    </Card>
  );
}
