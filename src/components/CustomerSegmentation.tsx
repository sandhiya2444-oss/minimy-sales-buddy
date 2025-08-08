import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSupabaseSalesData } from '@/hooks/useSupabaseSalesData';
import { Users, Crown, Star, User } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface CustomerSegment {
  name: string;
  count: number;
  revenue: number;
  averageOrderValue: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const CustomerSegmentation = () => {
  const { sales, getProductStats } = useSupabaseSalesData();

  const generateCustomerSegments = (): CustomerSegment[] => {
    // For demo purposes, we'll segment based on purchase patterns from sales data
    // In a real app, you'd have actual customer data
    
    const productStats = getProductStats();
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalTransactions = sales.length;
    
    // Simulate customer segments based on sales patterns
    const segments: CustomerSegment[] = [
      {
        name: 'VIP Customers',
        count: Math.ceil(totalTransactions * 0.15), // 15% of customers
        revenue: totalRevenue * 0.45, // 45% of revenue
        averageOrderValue: totalRevenue * 0.45 / Math.ceil(totalTransactions * 0.15),
        color: '#8B5CF6',
        icon: Crown
      },
      {
        name: 'Regular Customers',
        count: Math.ceil(totalTransactions * 0.35), // 35% of customers
        revenue: totalRevenue * 0.35, // 35% of revenue
        averageOrderValue: totalRevenue * 0.35 / Math.ceil(totalTransactions * 0.35),
        color: '#10B981',
        icon: Star
      },
      {
        name: 'Occasional Buyers',
        count: Math.ceil(totalTransactions * 0.50), // 50% of customers
        revenue: totalRevenue * 0.20, // 20% of revenue
        averageOrderValue: totalRevenue * 0.20 / Math.ceil(totalTransactions * 0.50),
        color: '#F59E0B',
        icon: User
      }
    ];

    return segments.filter(segment => segment.count > 0);
  };

  const segments = generateCustomerSegments();
  const totalCustomers = segments.reduce((sum, segment) => sum + segment.count, 0);

  if (sales.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Customer Segmentation
          </CardTitle>
          <CardDescription>
            No sales data available for segmentation
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Customer Segmentation
        </CardTitle>
        <CardDescription>
          Customer analysis based on purchase behavior
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segments}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {segments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} customers`, 'Count']} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Segment Details */}
          <div className="space-y-4">
            {segments.map((segment) => {
              const IconComponent = segment.icon;
              const percentage = ((segment.count / totalCustomers) * 100).toFixed(1);
              
              return (
                <div 
                  key={segment.name}
                  className="flex items-center justify-between p-3 rounded-lg border"
                  style={{ borderLeftColor: segment.color, borderLeftWidth: '4px' }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="p-2 rounded-full"
                      style={{ backgroundColor: segment.color + '20' }}
                    >
                      <IconComponent 
                        className="h-4 w-4" 
                      />
                    </div>
                    <div>
                      <h4 className="font-medium">{segment.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {segment.count} customers ({percentage}%)
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{segment.revenue.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">
                      Avg: ₹{segment.averageOrderValue.toFixed(2)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold">{totalCustomers}</p>
            <p className="text-sm text-muted-foreground">Total Customers</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold">
              ₹{(segments.reduce((sum, s) => sum + s.averageOrderValue, 0) / segments.length).toFixed(0)}
            </p>
            <p className="text-sm text-muted-foreground">Avg Order Value</p>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold">
              {segments.length > 0 ? segments[0].name.split(' ')[0] : 'N/A'}
            </p>
            <p className="text-sm text-muted-foreground">Top Segment</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};