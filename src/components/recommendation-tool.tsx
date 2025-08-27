'use client';

import { useState, useTransition } from 'react';
import { getRecommendation, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, LoaderCircle, Terminal } from 'lucide-react';

export function RecommendationTool() {
  const [state, setState] = useState<FormState | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await getRecommendation(formData);
      setState(result);
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      <form action={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="problemDescription" className="font-semibold text-lg">Describe Your Business Problem</Label>
          <p className="text-sm text-muted-foreground mb-2">Tell us what you're struggling with, and we'll suggest the best service to help you grow.</p>
          <Textarea
            id="problemDescription"
            name="problemDescription"
            placeholder="e.g., 'My business needs an online presence to look more credible' or 'I want to reach more customers online but don't know how.'"
            className="min-h-[120px] text-base"
            required
          />
        </div>
        <Button type="submit" disabled={isPending} className="w-full" size="lg">
            {isPending ? (
                <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Getting Recommendation...
                </>
            ) : (
                'Get Recommendation'
            )}
        </Button>
      </form>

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
    </div>
  );
}
