
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { formatNumber } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface AnswerCardProps {
  title: string;
  icon: React.ElementType;
  content: string | React.ReactNode;
  sources?: string[];
  trend?: {
    value: string;
    label: string;
  };
}

export function AnswerCard({
  title,
  icon: Icon,
  content,
  sources,
  trend,
}: AnswerCardProps) {
  return (
    <Card className="rounded-2xl shadow-soft transition-shadow duration-300 hover:shadow-soft-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {typeof content === 'string' ? (
          <div className="space-y-4 text-sm text-foreground/80">
            {content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ) : (
          content
        )}
      </CardContent>
      {(sources?.length || trend) && (
        <CardFooter className="flex-col items-start gap-2 pt-4">
          {trend && (
            <div className="flex items-center gap-2">
              <Badge variant={trend.value.startsWith('+') ? 'default' : 'destructive'}>
                {trend.value}
              </Badge>
              <span className="text-xs text-muted-foreground">{trend.label}</span>
            </div>
          )}
          {sources && sources.length > 0 && (
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="sources" className="border-none">
                <AccordionTrigger className="py-1 text-xs text-muted-foreground hover:no-underline">
                  Sources
                </AccordionTrigger>
                <AccordionContent className="pt-2">
                  <ul className="list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                    {sources.map((source, index) => (
                      <li key={index}>
                        <a
                          href="#"
                          className="hover:underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {source}
                        </a>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </CardFooter>
      )}
    </Card>
  );
}

AnswerCard.Skeleton = function AnswerCardSkeleton() {
  return (
    <Card className="rounded-2xl shadow-soft">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-5 w-5 rounded-full" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-4 w-1/4" />
      </CardFooter>
    </Card>
  );
};
