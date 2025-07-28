import { IndianRupee, Package, TrendingUp, Calendar } from "lucide-react";
import { StatCard } from "./StatCard";
import { useSalesData } from "@/hooks/useSalesData";

export const DashboardStats = () => {
  const { getDailySummary, getWeeklySummary } = useSalesData();
  const todayStats = getDailySummary();
  const weekStats = getWeeklySummary();

  const formatCurrency = (amount: number) => {
    return `₹${amount.toFixed(2)}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Today's Revenue"
        value={formatCurrency(todayStats.totalRevenue)}
        icon={IndianRupee}
        variant="revenue"
        subtitle={`${todayStats.totalSales} sales`}
      />
      
      <StatCard
        title="Items Sold Today"
        value={todayStats.itemCount}
        icon={Package}
        variant="profit"
        subtitle={todayStats.topSellingItem ? `Top: ${todayStats.topSellingItem}` : 'No sales yet'}
      />
      
      <StatCard
        title="Weekly Revenue"
        value={formatCurrency(weekStats.totalRevenue)}
        icon={TrendingUp}
        variant="default"
        subtitle={`${weekStats.totalSales} total sales`}
      />
      
      <StatCard
        title="Daily Average"
        value={formatCurrency(weekStats.averageDaily)}
        icon={Calendar}
        variant="warning"
        subtitle="Last 7 days"
      />
    </div>
  );
};