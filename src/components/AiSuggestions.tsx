'use client';

import { useFormState } from 'react-dom';
import React, { useEffect, useRef } from 'react';
import { AlertCircle, ExternalLink, Lightbulb, ThumbsUp } from 'lucide-react';
import { getAiSuggestions, type FormState } from '@/app/actions';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/SubmitButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialState: FormState = { message: '' };

export default function AiSuggestions() {
  const [state, formAction] = useFormState(getAiSuggestions, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'success') {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="profileDescription">Profile Description</Label>
          <Textarea
            id="profileDescription"
            name="profileDescription"
            placeholder="e.g., I'm a frontend developer who loves React and building beautiful UIs."
            required
            aria-describedby="profileDescription-error"
          />
          {state.errors?.profileDescription && (
            <p id="profileDescription-error" className="text-sm font-medium text-destructive">
              {state.errors.profileDescription[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="recentContent">Recent Content Summary</Label>
          <Textarea
            id="recentContent"
            name="recentContent"
            placeholder="e.g., I recently posted a tutorial on Next.js Server Actions and a thread about my new side project."
            required
            aria-describedby="recentContent-error"
          />
          {state.errors?.recentContent && (
            <p id="recentContent-error" className="text-sm font-medium text-destructive">
              {state.errors.recentContent[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="userGoals">Your Goals</Label>
          <Textarea
            id="userGoals"
            name="userGoals"
            placeholder="e.g., I want to grow my Twitter following and find new clients for freelance work."
            required
            aria-describedby="userGoals-error"
          />
          {state.errors?.userGoals && (
            <p id="userGoals-error" className="text-sm font-medium text-destructive">
              {state.errors.userGoals[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="exampleLinks">Example Links (Optional)</Label>
          <Input
            id="exampleLinks"
            name="exampleLinks"
            placeholder="e.g., https://example.com - a great resource for..."
          />
        </div>
        <SubmitButton />
      </form>

      {state.message && state.message !== 'success' && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {state.links && state.links.length > 0 && (
        <div className="space-y-4 pt-4">
           <h3 className="text-lg font-semibold flex items-center"><ThumbsUp className="h-5 w-5 mr-2 text-primary" /> Here are your suggestions:</h3>
          {state.links.map((link, index) => (
            <Card key={index}>
              <CardHeader>
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="group">
                  <CardTitle className="flex items-center text-primary break-all">
                    {link.url}
                    <ExternalLink className="h-4 w-4 ml-2 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </CardTitle>
                </a>
                <CardDescription className="flex items-center pt-2">
                  <ThumbsUp className="h-4 w-4 mr-2 text-green-500" />
                  Expected Engagement: {link.expectedEngagementIncrease}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-start">
                  <Lightbulb className="h-5 w-5 mr-3 mt-1 shrink-0 text-accent" />
                  <p className="text-sm text-muted-foreground">{link.reason}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
