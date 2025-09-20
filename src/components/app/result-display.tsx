"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CodeHighlight } from "@/components/app/code-highlight";
import { BookText, Code2 } from "lucide-react";

type AiResponse = {
  explanation: string;
  codeExample: string;
} | null;

type ResultDisplayProps = {
  response: AiResponse;
  isLoading: boolean;
  language: string;
};

const LoadingSkeleton = () => (
  <div className="space-y-8">
    <Card>
      <CardHeader>
        <Skeleton className="h-8 w-1/2" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <Skeleton className="h-8 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-40 w-full" />
      </CardContent>
    </Card>
  </div>
);

export function ResultDisplay({
  response,
  isLoading,
  language,
}: ResultDisplayProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!response) {
    return null;
  }

  return (
    <div id="printable-area" className="printable-area space-y-8">
      <Card className="print-card print-break-inside-avoid shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <BookText className="text-primary" />
            Explanation
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none text-foreground">
          <p>{response.explanation}</p>
        </CardContent>
      </Card>

      <Card className="print-card print-break-inside-avoid shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Code2 className="text-primary" />
            Code Example
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CodeHighlight code={response.codeExample} language={language} />
        </CardContent>
      </Card>
    </div>
  );
}
