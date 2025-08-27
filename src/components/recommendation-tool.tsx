'use client';

import { useState, useTransition, useRef } from 'react';
import { getRecommendation, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, LoaderCircle, Terminal } from 'lucide-react';

export function RecommendationTool() {
  const [state, setState] = useState<FormState | null>(null);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await getRecommendation(formData);
      setState(result);
      if (result.success) {
        formRef.current?.reset();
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
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      <div className="rounded-lg border bg-card text-card-foreground p-4 mb-4">
        <p className="text-muted-foreground">Halo, saya Yukdigitalz Assist. Apakah ada yang bisa saya bantu?</p>
      </div>
      
      {state && !state.success && state.message && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {state && state.success && state.data && (
        <Card className="bg-primary/10 border-primary/20 animate-in fade-in-50 duration-500">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                    <Lightbulb className="h-6 w-6" />
                    Our Recommendation
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-bold text-xl">{state.data.serviceRecommendation}</h3>
                    <p className="text-muted-foreground mt-1">{state.data.justification}</p>
                </div>
            </CardContent>
        </Card>
      )}

      <form ref={formRef} action={handleSubmit} className="space-y-4 fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-3xl p-4 bg-background">
        <div className="relative">
          <Textarea
            id="problemDescription"
            name="problemDescription"
            placeholder="Ketik pesan Anda di sini..."
            className="min-h-[50px] text-base pr-20"
            required
            onKeyDown={handleKeyDown}
          />
          <Button type="submit" disabled={isPending} className="absolute right-2 top-1/2 -translate-y-1/2" size="lg">
              {isPending ? (
                  <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  </>
              ) : (
                  'Kirim'
              )}
          </Button>
        </div>
      </form>
    </div>
  );
}
