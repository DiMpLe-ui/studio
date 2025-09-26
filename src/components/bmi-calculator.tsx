"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  height: z.coerce.number().min(1, 'Height is required'),
  weight: z.coerce.number().min(1, 'Weight is required'),
});

type BmiResult = {
  value: number;
  category: string;
  color: string;
};

export function BmiCalculator() {
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
  const [bmiResult, setBmiResult] = useState<BmiResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { height: 0, weight: 0 },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    let bmi = 0;
    if (units === 'metric') {
      const heightInMeters = values.height / 100;
      bmi = values.weight / (heightInMeters * heightInMeters);
    } else {
      bmi = (values.weight / (values.height * values.height)) * 703;
    }

    let category = '';
    let color = '';
    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-500';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal weight';
      color = 'text-green-500';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      color = 'text-amber-500';
    } else {
      category = 'Obesity';
      color = 'text-red-500';
    }

    setBmiResult({ value: parseFloat(bmi.toFixed(1)), category, color });
  };
  
  const handleUnitChange = (isMetric: boolean) => {
    setUnits(isMetric ? 'metric' : 'imperial');
    form.reset({ height: 0, weight: 0 });
    setBmiResult(null);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>BMI Calculator</CardTitle>
        <CardDescription>Calculate your Body Mass Index.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Label htmlFor="unit-switch">Imperial</Label>
          <Switch
            id="unit-switch"
            checked={units === 'metric'}
            onCheckedChange={handleUnitChange}
          />
          <Label htmlFor="unit-switch">Metric</Label>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="height"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Height ({units === 'metric' ? 'cm' : 'in'})</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder={`Enter height in ${units === 'metric' ? 'cm' : 'in'}`} {...field} />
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
                  <FormLabel>Weight ({units === 'metric' ? 'kg' : 'lbs'})</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder={`Enter weight in ${units === 'metric' ? 'kg' : 'lbs'}`} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Calculate BMI</Button>
          </form>
        </Form>
      </CardContent>
      {bmiResult && (
        <>
          <Separator className="my-4" />
          <CardFooter className="flex-col items-start gap-2">
            <p className="text-sm text-muted-foreground">Your BMI is</p>
            <p className={`text-5xl font-bold ${bmiResult.color}`}>{bmiResult.value}</p>
            <p className={`font-semibold ${bmiResult.color}`}>{bmiResult.category}</p>
          </CardFooter>
        </>
      )}
    </Card>
  );
}
