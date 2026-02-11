'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { useRouter, useSearchParams } from 'next/navigation';

const chartData = [
  { semester: 'Sem 1', semesterNumber: '1', performance: 85 },
  { semester: 'Sem 2', semesterNumber: '2', performance: 78 },
  { semester: 'Sem 3', semesterNumber: '3', performance: 92 },
  { semester: 'Sem 4', semesterNumber: '4', performance: 81 },
  { semester: 'Sem 5', semesterNumber: '5', performance: 75 },
  { semester: 'Sem 6', semesterNumber: '6', performance: 88 },
];

const chartConfig = {
  performance: {
    label: 'Performance',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function PerformanceChart() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSemester = searchParams.get('semester') || '1';

  const handleBarClick = (data: any) => {
    if (data.semesterNumber) {
      const params = new URLSearchParams(searchParams);
      params.set('semester', data.semesterNumber);
      router.push(`/dashboard?${params.toString()}`);
    }
  };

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
          cursor={{
            fill: 'hsl(var(--accent))',
            radius: 8,
          }}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar
          dataKey="performance"
          radius={8}
          onClick={handleBarClick}
          className="cursor-pointer"
        >
          {chartData.map((entry) => (
            <Cell
              key={`cell-${entry.semesterNumber}`}
              fill={
                currentSemester === entry.semesterNumber
                  ? 'hsl(var(--primary))'
                  : 'hsl(var(--primary) / 0.3)'
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
