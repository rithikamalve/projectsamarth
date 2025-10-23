
'use client';

import React, { useState } from 'react';
import { BrainCircuit, Search, Loader, BarChartBig, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AnswerCard } from './AnswerCard';
import { useToast } from '@/hooks/use-toast';
import { runProductionAnalysis, runPolicyArgumentGeneration } from '@/app/actions';
import type { AnalyzeProductionTrendOutput } from '@/ai/flows/analyze-production-trend';
import type { PolicyArgumentOutput } from '@/ai/flows/policy-argument-tool';
import { Skeleton } from '../ui/skeleton';

export default function Ask() {
  const { toast } = useToast();
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeProductionTrendOutput | null>(null);
  const [policyResult, setPolicyResult] = useState<PolicyArgumentOutput | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!question.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a question.',
      });
      return;
    }
    setLoading(true);
    setAnalysisResult(null);
    setPolicyResult(null);

    try {
      // This is a simple heuristic to decide which AI flow to call.
      // A more sophisticated implementation could use an LLM to route the query.
      if (question.toLowerCase().includes('policy') || question.toLowerCase().includes('argument')) {
        const { data, error } = await runPolicyArgumentGeneration({
            geographicRegion: "Vidarbha, Maharashtra",
            cropTypeA: "Millet",
            cropTypeB: "Sugarcane",
            yearsOfHistoricalData: 15,
        });
        if (error) throw new Error(error);
        setPolicyResult(data);
      } else {
        const { data, error } = await runProductionAnalysis({
            cropType: "Rice",
            geographicRegion: "Punjab",
            years: 10,
        });
        if (error) throw new Error(error);
        setAnalysisResult(data);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  const Answer = () => {
    if (loading) {
      return (
        <div className="mt-8 space-y-8">
            <Skeleton className="h-[200px] w-full rounded-2xl" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <Skeleton className="h-[200px] w-full rounded-2xl" />
                <Skeleton className="h-[200px] w-full rounded-2xl" />
            </div>
        </div>
      );
    }

    if (!analysisResult && !policyResult) {
      return null;
    }

    const answer = analysisResult?.summary || (policyResult?.arguments ? policyResult.arguments.join('\n\n') : 'No answer available.');
    const sources = analysisResult?.dataSources || [];

    return (
      <div className="mt-8 space-y-8">
        <AnswerCard title="Answer" icon={BrainCircuit} content={answer} sources={sources} />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {analysisResult && (
                <AnswerCard
                title="Production Trend"
                icon={BarChartBig}
                content="Placeholder for production trend chart."
                />
            )}
            {policyResult && (
                 <AnswerCard
                 title="Arguments Visualization"
                 icon={BarChartBig}
                 content="Placeholder for policy arguments chart."
                 />
            )}
            <AnswerCard
              title="Climate Correlation"
              icon={TrendingUp}
              content="Placeholder for climate correlation chart."
            />
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      <Card className="rounded-2xl shadow-lg">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <Textarea
                placeholder="Ask about crops, climate, or production trends..."
                className="w-full resize-none rounded-lg border-2 border-input p-4 pr-12 text-base focus:border-primary"
                rows={2}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={loading}
              />
              <Button
                type="submit"
                size="icon"
                className="absolute bottom-3 right-3 h-8 w-8 transition-transform hover:scale-110"
                disabled={loading}
              >
                {loading ? <Loader className="h-4 w-4" /> : <Search className="h-4 w-4" />}
              </Button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Select disabled={loading}>
                <SelectTrigger className="rounded-full">
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="punjab">Punjab</SelectItem>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="karnataka">Karnataka</SelectItem>
                </SelectContent>
              </Select>
              <Select disabled={loading}>
                <SelectTrigger className="rounded-full">
                  <SelectValue placeholder="Crop Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="millet">Millet</SelectItem>
                  <SelectItem value="sugarcane">Sugarcane</SelectItem>
                </SelectContent>
              </Select>
              <Select disabled={loading}>
                <SelectTrigger className="rounded-full">
                  <SelectValue placeholder="Year Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">Last 5 Years</SelectItem>
                  <SelectItem value="10">Last 10 Years</SelectItem>
                  <SelectItem value="20">Last 20 Years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardContent>
      </Card>
      <Answer />
    </div>
  );
}
