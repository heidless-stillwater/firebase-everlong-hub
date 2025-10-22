"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getDiscographyTrivia } from "@/ai/flows/discography-trivia";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  query: z.string().min(2, { message: "Please enter a song or album name." }),
});

export function DiscographyAiTool() {
  const [trivia, setTrivia] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTrivia(null);
    setError(null);
    try {
      const result = await getDiscographyTrivia({ query: values.query });
      setTrivia(result.trivia);
    } catch (e: any) {
      setError("Failed to get trivia. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="font-headline text-lg font-semibold flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        AI Discography Expert
      </h3>
      <p className="text-sm text-muted-foreground">
        Ask for interesting facts about any Foo Fighters song or album.
      </p>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row items-start gap-4"
        >
          <FormField
            control={form.control}
            name="query"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input placeholder="e.g., Everlong or Wasting Light" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto flex-shrink-0">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Trivia
          </Button>
        </form>
      </Form>
      {trivia && (
        <Alert>
            <Sparkles className="h-4 w-4" />
          <AlertTitle className="font-headline">Trivia Result</AlertTitle>
          <AlertDescription>
            <div className="prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: trivia.replace(/\n/g, '<br />') }} />
          </AlertDescription>
        </Alert>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
