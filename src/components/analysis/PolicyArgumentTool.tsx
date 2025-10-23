"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Leaf, TestTube, Wind, BookOpen } from "lucide-react";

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
import { runPolicyArgumentGeneration } from "@/app/actions";
import type { PolicyArgumentOutput } from "@/ai/flows/policy-argument-tool";

const formSchema = z.object({
  geographicRegion: z.string().min(2, "Region is required."),
  cropTypeA: z.string().min(2, "Drought-resistant crop is required."),
  cropTypeB: z.string().min(2, "Water-intensive crop is required."),
  yearsOfHistoricalData: z.coerce.number().int().min(1).max(50),
});

type FormData = z.infer<typeof formSchema>;

export default function PolicyArgumentTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PolicyArgumentOutput | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      geographicRegion: "Vidarbha, Maharashtra",
      cropTypeA: "Millet",
      cropTypeB: "Sugarcane",
      yearsOfHistoricalData: 15,
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setError(null);
    setResult(null);
    const { data, error } = await runPolicyArgumentGeneration(values);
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
          <BookOpen className="h-6 w-6 text-primary" />
          <span>Policy Argument Tool</span>
        </CardTitle>
        <CardDescription>
          Generate data-backed arguments for promoting drought-resistant crops.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="geographicRegion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Geographic Region</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Vidarbha, Maharashtra" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="cropTypeA"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Drought-Resistant Crop</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Millet" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cropTypeB"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Water-Intensive Crop</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sugarcane" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="yearsOfHistoricalData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years of Historical Data</FormLabel>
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
                <TestTube className="mr-2 h-4 w-4" />
              )}
              Generate Arguments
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
            <h3 className="font-semibold text-lg">Generated Arguments:</h3>
            <ul className="space-y-4">
              {result.arguments.map((arg, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold mt-1">
                    {index + 1}
                  </span>
                  <p className="text-sm text-foreground/90">{arg}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
