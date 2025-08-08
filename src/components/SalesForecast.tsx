import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSupabaseSalesData } from '@/hooks/useSupabaseSalesData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ForecastData {
  date: string;
  actual?: number;
  forecast: number;
  type: 'actual' | 'forecast';
}

export const SalesForecast = () => {
  const { sales } = useSupabaseSalesData();

  const generateForecast = (): ForecastData[] => {
    try {
      if (sales.length < 7) {
        return [];
      }

      // Get last 30 days of sales data
      const last30Days = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return date.toDateString();
      });

      const dailyRevenue = last30Days.map(dateStr => {
        const daySales = sales.filter(sale => sale.timestamp.toDateString() === dateStr);
        const revenue = daySales.reduce((sum, sale) => sum + sale.total, 0);
        return { date: dateStr, revenue };
      });

      // Simple moving average for forecast
      const actualData: ForecastData[] = dailyRevenue.slice(-14).map(day => ({
        date: new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        actual: day.revenue,
        forecast: day.revenue,
        type: 'actual' as const
      }));

      // Calculate trend for next 7 days
      const recentRevenues = dailyRevenue.slice(-7).map(d => d.revenue);
      const avgRevenue = recentRevenues.reduce((a, b) => a + b, 0) / recentRevenues.length;
      const trend = (recentRevenues[recentRevenues.length - 1] - recentRevenues[0]) / 7;

      const forecastData: ForecastData[] = Array.from({ length: 7 }, (_, i) => {
        const forecastDate = new Date();
        forecastDate.setDate(forecastDate.getDate() + i + 1);
        
        return {
          date: forecastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          forecast: Math.max(0, avgRevenue + (trend * (i + 1))),
          type: 'forecast' as const
        };
      });

      return [...actualData, ...forecastData];
    } catch (error) {
      console.error('Error generating forecast:', error);
      return [];
    }
  };

  const forecastData = generateForecast();
  
  if (forecastData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Sales Forecast
          </CardTitle>
          <CardDescription>
            Need at least 7 days of sales data to generate forecast
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const lastActual = forecastData.filter(d => d.type === 'actual').slice(-1)[0]?.actual || 0;
  const firstForecast = forecastData.filter(d => d.type === 'forecast')[0]?.forecast || 0;
  const trendDirection = firstForecast > lastActual ? 'up' : firstForecast < lastActual ? 'down' : 'stable';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Sales Forecast
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          Next 7 days prediction
          {trendDirection === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
          {trendDirection === 'down' && <TrendingDown className="h-4 w-4 text-red-500" />}
          {trendDirection === 'stable' && <Minus className="h-4 w-4 text-yellow-500" />}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis tickFormatter={(value) => `₹${value}`} />
            <Tooltip 
              formatter={(value, name) => [`₹${Number(value).toFixed(2)}`, name === 'actual' ? 'Actual' : 'Forecast']}
            />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="#8884d8" 
              strokeWidth={2}
              dot={{ fill: '#8884d8', strokeWidth: 2 }}
              connectNulls={false}
            />
            <Line 
              type="monotone" 
              dataKey="forecast" 
              stroke="#82ca9d" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#82ca9d', strokeWidth: 2 }}
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};