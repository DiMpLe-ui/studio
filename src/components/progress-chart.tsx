"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { ProgressEntry } from '@/lib/types';
import { ChartTooltip, ChartTooltipContent, ChartContainer } from '@/components/ui/chart';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';


type ChartData = {
    date: string;
    Weight: number;
    BMI: number;
}

export function ProgressChart({ data }: { data: ProgressEntry[] }) {
    if (data.length < 2) {
        return (
            <div className="flex items-center justify-center h-[300px] rounded-lg border border-dashed">
                <p className="text-muted-foreground">Log at least two entries to see your progress chart.</p>
            </div>
        )
    }
    
    const chartData: ChartData[] = data.map(entry => ({
        date: format(new Date(entry.date), 'MMM d'),
        Weight: entry.weight,
        BMI: entry.bmi
    }));

    return (
        <div className="w-full h-[300px]">
            <ChartContainer
                config={{
                    Weight: { label: "Weight (kg)", color: "hsl(var(--chart-1))" },
                    BMI: { label: "BMI", color: "hsl(var(--chart-2))" },
                }}
            >
                <LineChart
                    data={chartData}
                    margin={{
                        top: 5, right: 20, left: -10, bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis yAxisId="left" domain={['dataMin - 2', 'dataMax + 2']} stroke="hsl(var(--chart-1))" tickLine={false} axisLine={false} />
                    <YAxis yAxisId="right" orientation="right" domain={['dataMin - 2', 'dataMax + 2']} stroke="hsl(var(--chart-2))" tickLine={false} axisLine={false} />
                     <ChartTooltip
                        cursor={true}
                        content={<ChartTooltipContent indicator="dot" />}
                     />
                    <Line yAxisId="left" type="monotone" dataKey="Weight" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={true} />
                    <Line yAxisId="right" type="monotone" dataKey="BMI" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={true} />
                </LineChart>
            </ChartContainer>
        </div>
    );
}
