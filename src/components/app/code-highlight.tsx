"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Clipboard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type CodeHighlightProps = {
  code: string;
  language: string;
};

export function CodeHighlight({ code, language }: CodeHighlightProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  const onCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setHasCopied(true);
      toast({ title: "Copied to clipboard!" });
      setTimeout(() => setHasCopied(false), 2000);
    }).catch(err => {
      toast({ variant: "destructive", title: "Failed to copy", description: "Could not copy text to clipboard." });
    });
  };

  return (
    <div className="relative group">
      <pre className="bg-muted/50 p-4 rounded-md border border-border print-code-bg">
        <code className={`language-${language} font-code text-sm`}>
          {code}
        </code>
      </pre>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity no-print"
        onClick={onCopy}
        aria-label="Copy code"
      >
        {hasCopied ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Clipboard className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
