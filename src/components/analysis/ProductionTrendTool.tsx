"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BarChart, Sprout, ClipboardList, BookCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader } from "@/components/ui/loader";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { runProductionAnalysis } from "@/app/actions";
import type { AnalyzeProductionTrendOutput } from "@/ai/flows/analyze-production-trend";

const formSchema = z.object({
  cropType: z.string().min(2, "Crop type is required."),
  geographicRegion: z.string().min(2, "Region is required."),
  years: z.coerce.number().int().min(1).max(50),
});

type FormData = z.infer<typeof formSchema>;

export default function ProductionTrendTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeProductionTrendOutput | null>(
    null
  );

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropType: "Rice",
      geographicRegion: "Punjab",
      years: 10,
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setError(null);
    setResult(null);
    const { data, error } = await runProductionAnalysis(values);
    if (error) {
      setError(error);
    } else {
      setResult(data);
    }
    setIsLoading(false);
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart className="h-6 w-6 text-primary" />
          <span>Production Trend Analysis</span>
        </CardTitle>
        <CardDescription>
          Analyze crop production trends and correlate with climate data over time.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="cropType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Crop Type</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Rice" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="geographicRegion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Geographic Region</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Punjab" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="years"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Years to Analyze</FormLabel>
                  <FormControl>
                    <Input type="number" min="1" max="50" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader className="mr-2 h-4 w-4" />
              ) : (
                <Sprout className="mr-2 h-4 w-4" />
              )}
              Analyze Trend
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex-col items-start">
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {result && (
          <div className="mt-4 w-full space-y-4">
            <div>
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-accent" />
                Analysis Summary
              </h3>
              <p className="text-sm text-foreground/90 mt-2">
                {result.summary}
              </p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <BookCheck className="h-5 w-5 text-accent" />
                Data Sources
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-foreground/80 mt-2">
                {result.dataSources.map((source, index) => (
                  <li key={index}>{source}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
