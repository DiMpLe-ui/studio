"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useUserData } from '@/hooks/use-user-data';
import { Goal } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Target } from 'lucide-react';

const goalSchema = z.object({
  targetWeight: z.coerce.number().min(1, 'Target weight is required.'),
  targetBmi: z.coerce.number().min(1, 'Target BMI is required.'),
});

export function GoalSetter() {
  const { goals, setGoals } = useUserData();

  const form = useForm<Goal>({
    resolver: zodResolver(goalSchema),
    defaultValues: goals,
  });

  const onSubmit = (values: Goal) => {
    setGoals(values);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Goal Setting</CardTitle>
        <CardDescription>Define what you want to achieve.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="targetWeight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Weight (kg)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g. 70" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetBmi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target BMI</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="e.g. 22.5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit"><Target className="mr-2 h-4 w-4" />Set Goals</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
