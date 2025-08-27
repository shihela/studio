'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ServiceList } from './service-list';
import { RecommendationTool } from './recommendation-tool';
import { Bot, ChevronLeft, MessageCircle, ArrowRight } from 'lucide-react';
import { Separator } from './ui/separator';

type View = 'menu' | 'services' | 'recommendation';

export function ChatInterface() {
  const [view, setView] = useState<View>('menu');

  const renderContent = () => {
    switch (view) {
      case 'services':
        return <ServiceList />;
      case 'recommendation':
        return <RecommendationTool />;
      case 'menu':
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in-50 duration-300">
            <Button variant="outline" size="lg" className="h-auto py-4 justify-between" onClick={() => setView('services')}>
              <div className="flex flex-col items-start text-left">
                <span className="font-bold text-base">Layanan & Harga</span>
                <span className="font-normal text-sm text-muted-foreground">Explore our services</span>
              </div>
              <ArrowRight className="h-5 w-5 ml-auto text-muted-foreground" />
            </Button>
            <Button variant="outline" size="lg" className="h-auto py-4 justify-between" onClick={() => setView('recommendation')}>
              <div className="flex flex-col items-start text-left">
                <span className="font-bold text-base">Rekomendasi</span>
                <span className="font-normal text-sm text-muted-foreground">Get an AI solution</span>
              </div>
              <ArrowRight className="h-5 w-5 ml-auto text-muted-foreground" />
            </Button>
            <Button asChild variant="outline" size="lg" className="h-auto py-4 justify-between">
              <a href="https://yukdigitalz.com/kontak" target="_blank" rel="noopener noreferrer">
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold text-base">Kontak</span>
                  <span className="font-normal text-sm text-muted-foreground">Get in touch with us</span>
                </div>
                <ArrowRight className="h-5 w-5 ml-auto text-muted-foreground" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-auto py-4 justify-between">
              <a href="https://yukdigitalz.com/kelas-belajar" target="_blank" rel="noopener noreferrer">
                <div className="flex flex-col items-start text-left">
                  <span className="font-bold text-base">Kelas Belajar</span>
                  <span className="font-normal text-sm text-muted-foreground">Join free classes</span>
                </div>
                <ArrowRight className="h-5 w-5 ml-auto text-muted-foreground" />
              </a>
            </Button>
          </div>
        );
    }
  };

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
        {view !== 'menu' && (
          <Button variant="ghost" onClick={() => setView('menu')} className="mb-4 text-primary hover:text-primary">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
        )}
        {renderContent()}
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
