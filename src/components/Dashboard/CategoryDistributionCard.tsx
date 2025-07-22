import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface CategoryData {
  name: string;
  value: number;
}

interface CategoryDistributionCardProps {
  title: string;
  data: CategoryData[];
}

const COLORS = ['#7c3aed', '#10b981', '#eab308'];

const CategoryDistributionCard = ({ title, data }: CategoryDistributionCardProps) => {
  // Preparar dados para o gráfico
  const chartData = useMemo(() => {
    return data.map((item, index) => ({
      name: item.name,
      value: item.value,
      color: COLORS[index % COLORS.length]
    }));
  }, [data]);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={36} />
              <Tooltip formatter={(value) => [`${value}%`, 'Distribuição']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryDistributionCard;
