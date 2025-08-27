'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { getRecommendation, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Lightbulb, LoaderCircle, Terminal, Bot, User, Link } from 'lucide-react';
import { Badge as BadgeComponent } from '@/components/ui/badge';


type Message = {
  id: number;
  sender: 'user' | 'bot';
  content: React.ReactNode;
  rawContent: string;
};

export function RecommendationTool() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      content: 'Halo, saya Yukdigitalz Assist. Apakah ada yang bisa saya bantu?',
      rawContent: 'Halo, saya Yukdigitalz Assist. Apakah ada yang bisa saya bantu?',
    },
  ]);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (formData: FormData) => {
    const problemDescription = formData.get('problemDescription') as string;
    if (!problemDescription.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(),
      sender: 'user',
      content: problemDescription,
      rawContent: problemDescription,
    };
    setMessages(prev => [...prev, newUserMessage]);

    const history = messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.rawContent,
    }));
    formData.append('history', JSON.stringify(history));

    startTransition(async () => {
      const result = await getRecommendation(formData);
      
      let newBotMessage: Message;
      if (result.success && result.data) {
        let content;
        let rawContent;
        if (result.data.serviceDetails) {
             rawContent = `${result.data.serviceRecommendation}. ${result.data.justification}. Harganya ${result.data.serviceDetails.price}.`;
             content = (
                <Card className="bg-primary/10 border-primary/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-primary">
                            <Lightbulb className="h-6 w-6" />
                            {result.data.serviceDetails.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p className="text-muted-foreground">{result.data.serviceDetails.content}</p>
                        <BadgeComponent variant="secondary">{result.data.serviceDetails.price}</BadgeComponent>
                    </CardContent>
                    <CardFooter>
                        <a href="https://yukdigitalz.com" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-1">
                            <Link className="h-4 w-4" />
                            Kunjungi Website Kami
                        </a>
                    </CardFooter>
                </Card>
             );
        } else {
            rawContent = `${result.data.serviceRecommendation}. ${result.data.justification}`;
            content = (
                <Card className="bg-primary/10 border-primary/20">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                    <Lightbulb className="h-6 w-6" />
                    Our Recommendation
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                    <h3 className="font-bold text-xl">{result.data.serviceRecommendation}</h3>
                    <p className="text-muted-foreground mt-1">{result.data.justification}</p>
                    </div>
                </CardContent>
                <CardFooter>
                    <p className='text-sm text-muted-foreground'>Apakah layanan ini tepat untuk kami informasikan lebih detail?</p>
                </CardFooter>
                </Card>
            );
        }

        newBotMessage = {
          id: Date.now() + 1,
          sender: 'bot',
          content,
          rawContent
        };
      } else {
        newBotMessage = {
          id: Date.now() + 1,
          sender: 'bot',
          content: (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{result.message}</AlertDescription>
            </Alert>
          ),
          rawContent: result.message
        };
      }
      setMessages(prev => [...prev, newBotMessage]);

      if (formRef.current) {
        formRef.current.reset();
      }
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (formRef.current) {
        const formData = new FormData(formRef.current);
        handleSubmit(formData);
      }
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div ref={chatContainerRef} className="flex-1 space-y-6 overflow-y-auto p-4 animate-in fade-in-50 duration-300">
        {messages.map(message => (
          <div key={message.id} className={`flex items-start gap-4 ${message.sender === 'user' ? 'justify-end' : ''}`}>
            {message.sender === 'bot' && (
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-5 w-5"/>
                </AvatarFallback>
              </Avatar>
            )}
            <div className={`rounded-lg p-3 max-w-[80%] ${
                message.sender === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-card-foreground border'
              }`}>
              <div className="text-sm">{message.content}</div>
            </div>
            {message.sender === 'user' && (
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-accent text-accent-foreground">
                  <User className="h-5 w-5"/>
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        {isPending && (
            <div className="flex items-start gap-4">
                 <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-5 w-5"/>
                    </AvatarFallback>
                </Avatar>
                <div className="rounded-lg p-3 bg-card border">
                    <LoaderCircle className="h-5 w-5 animate-spin text-primary" />
                </div>
            </div>
        )}
      </div>

      <form ref={formRef} action={handleSubmit} className="space-y-4 p-4 bg-background border-t">
        <div className="relative">
          <Textarea
            id="problemDescription"
            name="problemDescription"
            placeholder="Ketik pesan Anda di sini..."
            className="min-h-[50px] text-base pr-20"
            required
            onKeyDown={handleKeyDown}
            disabled={isPending}
          />
          <Button type="submit" disabled={isPending} className="absolute right-2 top-1/2 -translate-y-1/2" size="lg">
            {isPending ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              'Kirim'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
