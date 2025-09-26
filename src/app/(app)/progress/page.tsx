"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useUserData } from '@/hooks/use-user-data';
import { ProgressChart } from '@/components/progress-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';

const progressEntrySchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date" }),
  weight: z.number().min(1, "Weight is required"),
});

export default function ProgressPage() {
  const { progress, addProgress } = useUserData();
  
  const form = useForm<{date: string, weight: number}>({
    resolver: zodResolver(progressEntrySchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      weight: progress.length > 0 ? progress[progress.length - 1].weight : 0,
    },
  });

  const onSubmit = (values: {date: string, weight: number}) => {
    addProgress(values);
    form.reset({
      date: new Date().toISOString().split('T')[0],
      weight: values.weight,
    });
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Progress</CardTitle>
          <CardDescription>Visualize your weight and BMI changes over time.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProgressChart data={progress} />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Log New Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.1" placeholder="Enter weight" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">Log Progress</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
            <CardDescription>Your complete weigh-in history.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
             <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Weight (kg)</TableHead>
                    <TableHead className="text-right">BMI</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {progress.length > 0 ? (
                    [...progress].reverse().map((entry) => (
                      <TableRow key={entry.date}>
                        <TableCell>{format(new Date(entry.date), 'MMM d, yyyy')}</TableCell>
                        <TableCell>{entry.weight}</TableCell>
                        <TableCell className="text-right">{entry.bmi}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="h-24 text-center">
                        No progress logged yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
