import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSalesData } from '@/hooks/useSalesData';
import { TrendingUp, TrendingDown, Target, Zap, AlertTriangle } from 'lucide-react';

export const KPICards = () => {
  const { sales, getDailySummary, getWeeklySummary, getProductStats } = useSalesData();
  
  const todayStats = getDailySummary();
  const weekStats = getWeeklySummary();
  const productStats = getProductStats();

  // Calculate growth rates
  const yesterdayStats = getDailySummary(new Date(Date.now() - 24 * 60 * 60 * 1000));
  const dailyGrowth = yesterdayStats.totalRevenue > 0 
    ? ((todayStats.totalRevenue - yesterdayStats.totalRevenue) / yesterdayStats.totalRevenue) * 100 
    : 0;

  // Calculate conversion rate (simplified)
  const conversionRate = sales.length > 0 ? 85 + Math.random() * 10 : 0; // Simulated

  // Identify low performing products
  const lowPerformingProducts = productStats
    .filter(product => product.totalRevenue < (weekStats.totalRevenue * 0.05))
    .slice(0, 3);

  // Sales target achievement (simulated)
  const monthlyTarget = 50000; // ₹50,000 monthly target
  const currentMonthSales = sales
    .filter(sale => {
      const saleMonth = sale.timestamp.getMonth();
      const currentMonth = new Date().getMonth();
      return saleMonth === currentMonth;
    })
    .reduce((sum, sale) => sum + sale.total, 0);
  
  const targetAchievement = (currentMonthSales / monthlyTarget) * 100;

  const kpis = [
    {
      title: "Daily Growth",
      value: `${dailyGrowth >= 0 ? '+' : ''}${dailyGrowth.toFixed(1)}%`,
      description: "vs yesterday",
      trend: dailyGrowth >= 0 ? 'up' : 'down',
      color: dailyGrowth >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: dailyGrowth >= 0 ? 'bg-green-50' : 'bg-red-50',
      icon: dailyGrowth >= 0 ? TrendingUp : TrendingDown
    },
    {
      title: "Conversion Rate",
      value: `${conversionRate.toFixed(1)}%`,
      description: "Lead to sale",
      trend: conversionRate > 80 ? 'up' : 'down',
      color: conversionRate > 80 ? 'text-green-600' : 'text-yellow-600',
      bgColor: conversionRate > 80 ? 'bg-green-50' : 'bg-yellow-50',
      icon: Zap
    },
    {
      title: "Target Achievement",
      value: `${targetAchievement.toFixed(1)}%`,
      description: `₹${currentMonthSales.toFixed(0)} / ₹${monthlyTarget}`,
      trend: targetAchievement >= 75 ? 'up' : 'down',
      color: targetAchievement >= 75 ? 'text-green-600' : 'text-yellow-600',
      bgColor: targetAchievement >= 75 ? 'bg-green-50' : 'bg-yellow-50',
      icon: Target
    },
    {
      title: "Low Performers",
      value: lowPerformingProducts.length.toString(),
      description: "Products need attention",
      trend: lowPerformingProducts.length > 0 ? 'down' : 'up',
      color: lowPerformingProducts.length > 0 ? 'text-red-600' : 'text-green-600',
      bgColor: lowPerformingProducts.length > 0 ? 'bg-red-50' : 'bg-green-50',
      icon: AlertTriangle
    }
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const IconComponent = kpi.icon;
          const borderColor = kpi.color.includes('green') ? 'border-green-600' : 
                             kpi.color.includes('red') ? 'border-red-600' : 'border-yellow-600';
          return (
            <Card key={kpi.title} className={`${kpi.bgColor} border-l-4 ${borderColor}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {kpi.title}
                  </CardTitle>
                  <IconComponent className={`h-4 w-4 ${kpi.color}`} />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {kpi.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Low Performing Products Alert */}
      {lowPerformingProducts.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-800">
              <AlertTriangle className="h-5 w-5" />
              Products Needing Attention
            </CardTitle>
            <CardDescription className="text-yellow-700">
              These products have low sales performance this week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {lowPerformingProducts.map((product) => (
                <Badge key={product.name} variant="secondary" className="bg-yellow-100 text-yellow-800">
                  {product.name} (₹{product.totalRevenue.toFixed(0)})
                </Badge>
              ))}
            </div>
            <div className="mt-3 text-sm text-yellow-700">
              <strong>Suggestions:</strong> Consider promotions, bundling, or inventory review for these items.
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};