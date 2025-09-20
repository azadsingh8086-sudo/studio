"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Loader2, WandSparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const formSchema = z.object({
  concept: z.string().min(3, "Concept must be at least 3 characters long."),
  language: z.string(),
  library: z.string(),
});

type ConceptFormProps = {
  form: any; // UseFormReturn is complex to import here, 'any' is sufficient
  onSubmit: (values: z.infer<typeof formSchema>) => void;
  isPending: boolean;
};

export function ConceptForm({ form, onSubmit, isPending }: ConceptFormProps) {
  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="concept"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">Concept</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Convolutional Neural Network"
                      {...field}
                      className="text-base"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Language</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="text-base">
                          <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="javascript">JavaScript</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="library"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Library/Framework</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="text-base">
                          <SelectValue placeholder="Select a library" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="tensorflow">TensorFlow</SelectItem>
                        <SelectItem value="pytorch">PyTorch</SelectItem>
                        <SelectItem value="scikit-learn">Scikit-learn</SelectItem>
                        <SelectItem value="keras">Keras</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={isPending} size="lg">
                {isPending ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <WandSparkles />
                )}
                Generate
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
