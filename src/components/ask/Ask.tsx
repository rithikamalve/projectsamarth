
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
import { runAnswerQuestion } from '@/app/actions';
import type { AnswerQuestionOutput } from '@/ai/flows/answer-question';
import { Skeleton } from '../ui/skeleton';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { indianStates } from '@/lib/states';
import { MultiSelect, type Option } from './multi-select';

const cropOptions: Option[] = [
    { value: "rice", label: "Rice" },
    { value: "millet", label: "Millet" },
    { value: "sugarcane", label: "Sugarcane" },
    { value: "wheat", label: "Wheat" },
    { value: "cotton", label: "Cotton" },
    { value: "maize", label: "Maize" },
];

const stateOptions: Option[] = indianStates.map(s => ({ value: s, label: s }));

export default function Ask() {
  const { toast } = useToast();
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnswerQuestionOutput | null>(null);

  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
  const [year, setYear] = useState<string | undefined>();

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
    setResult(null);

    try {
      const { data, error } = await runAnswerQuestion({
        question,
        // For now, we join multiple selections. The AI prompt may need to be updated
        // to better handle multiple regions/crops if this is not sufficient.
        geographicRegion: selectedStates.length > 0 ? selectedStates.join(', ') : undefined,
        cropType: selectedCrops.length > 0 ? selectedCrops.join(', ') : undefined,
        years: year ? parseInt(year) : undefined,
      });

      if (error) throw new Error(error);
      setResult(data);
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

    if (!result) {
      return null;
    }

    const answer = result.answer || 'No answer available.';
    const sources = result.sources || [];
    const productionTrend = result.productionTrend;
    const climateCorrelation = result.climateCorrelation;

    return (
      <div className="mt-8 space-y-8">
        <AnswerCard title="Answer" icon={BrainCircuit} content={answer} sources={sources} />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {productionTrend && productionTrend.length > 0 && (
                <AnswerCard
                title="Production Trend"
                icon={BarChartBig}
                content={
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={productionTrend}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}K`}/>
                        <Bar dataKey="value" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                }
                />
            )}
            {climateCorrelation && climateCorrelation.length > 0 && (
                 <AnswerCard
                 title="Climate Correlation"
                 icon={TrendingUp}
                 content={
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={climateCorrelation}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}mm`}/>
                        <Bar dataKey="value" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                 }
                 />
            )}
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
                {loading ? <Loader className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              </Button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
               <MultiSelect
                options={stateOptions}
                selected={selectedStates}
                onChange={setSelectedStates}
                placeholder="State"
                className="rounded-full"
                disabled={loading}
               />
               <MultiSelect
                options={cropOptions}
                selected={selectedCrops}
                onChange={setSelectedCrops}
                placeholder="Crop Type"
                className="rounded-full"
                disabled={loading}
               />
              <Select disabled={loading} onValueChange={setYear} value={year}>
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
