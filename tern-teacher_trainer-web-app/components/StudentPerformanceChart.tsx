// FIX: Removed invalid <script> tags that were wrapping the component, causing compilation errors.
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';
import type { PerformanceData } from '../types';

interface StudentPerformanceChartProps {
  data: PerformanceData[];
  chartType?: 'line' | 'bar';
}

const StudentPerformanceChart: React.FC<StudentPerformanceChartProps> = ({ data, chartType = 'line' }) => {
  // Map category values to display names
  const getCategoryDisplayName = (category: string): string => {
    const categoryMap: Record<string, string> = {
      'script': 'Script',
      'vocab': 'Vocabulary',
      'quizzes': 'Quizzes',
      'voice': 'Timed Tests',
    };
    return categoryMap[category] || category;
  };

  const chartData = data.map(d => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    [getCategoryDisplayName(d.category)]: d.score,
  })).reduce((acc, curr) => {
    const existing = acc.find(item => item.date === curr.date);
    if (existing) {
      Object.assign(existing, curr);
    } else {
      acc.push(curr);
    }
    return acc;
  }, [] as Record<string, any>[]);

  const categories = [...new Set(data.map(d => getCategoryDisplayName(d.category)))];
  const colors = ['#047857', '#0d9488', '#ec4899', '#f59e0b'];

  const ChartComponent = chartType === 'line' ? LineChart : BarChart;

  return (
    <div className="w-full h-96 bg-surface p-4 rounded-lg">
      <ResponsiveContainer>
        <ChartComponent data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" stroke="#6b7280" />
          <YAxis stroke="#6b7280" domain={[0, 100]} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '0.5rem' }} 
            labelStyle={{ color: '#1f2937' }}
          />
          <Legend wrapperStyle={{ color: '#6b7280' }}/>
          {categories.map((cat, i) => 
            chartType === 'line' ? (
              <Line key={cat} type="monotone" dataKey={cat} stroke={colors[i % colors.length]} strokeWidth={2} />
            ) : (
              <Bar key={cat} dataKey={cat} fill={colors[i % colors.length]} />
            )
          )}
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  );
};

export default StudentPerformanceChart;
