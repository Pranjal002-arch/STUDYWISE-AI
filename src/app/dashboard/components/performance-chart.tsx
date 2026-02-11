'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { semester: 'Sem 1', performance: 85 },
  { semester: 'Sem 2', performance: 78 },
  { semester: 'Sem 3', performance: 92 },
  { semester: 'Sem 4', performance: 81 },
  { semester: 'Sem 5', performance: 75 },
  { semester: 'Sem 6', performance: 88 },
];

const chartConfig = {
  performance: {
    label: 'Performance',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function PerformanceChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="semester"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis
          unit="%"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          domain={[0, 100]}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="performance" fill="var(--color-performance)" radius={8} />
      </BarChart>
    </ChartContainer>
  );
}
