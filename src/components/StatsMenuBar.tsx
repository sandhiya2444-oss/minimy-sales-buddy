import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { useSupabaseSalesData } from "@/hooks/useSupabaseSalesData";
import { IndianRupee, Package, TrendingUp, Calendar } from "lucide-react";

export const StatsMenuBar = () => {
  const { getDailySummary, getWeeklySummary } = useSupabaseSalesData();
  const todayStats = getDailySummary();
  const weekStats = getWeeklySummary();

  const formatCurrency = (amount: number) => {
    return `₹${amount.toFixed(2)}`;
  };

  return (
    <Menubar className="border-0 bg-transparent">
      <MenubarMenu>
        <MenubarTrigger className="flex items-center gap-2">
          <IndianRupee className="h-4 w-4" />
          Today's Revenue
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <div className="flex flex-col">
              <span className="font-semibold">{formatCurrency(todayStats.totalRevenue)}</span>
              <span className="text-xs text-muted-foreground">{todayStats.totalSales} sales</span>
            </div>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      <MenubarMenu>
        <MenubarTrigger className="flex items-center gap-2">
          <Package className="h-4 w-4" />
          Items Sold Today
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <div className="flex flex-col">
              <span className="font-semibold">{todayStats.itemCount}</span>
              <span className="text-xs text-muted-foreground">
                {todayStats.topSellingItem ? `Top: ${todayStats.topSellingItem}` : 'No sales yet'}
              </span>
            </div>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      <MenubarMenu>
        <MenubarTrigger className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          Weekly Revenue
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <div className="flex flex-col">
              <span className="font-semibold">{formatCurrency(weekStats.totalRevenue)}</span>
              <span className="text-xs text-muted-foreground">{weekStats.totalSales} total sales</span>
            </div>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      <MenubarMenu>
        <MenubarTrigger className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Daily Average
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <div className="flex flex-col">
              <span className="font-semibold">{formatCurrency(weekStats.averageDaily)}</span>
              <span className="text-xs text-muted-foreground">Last 7 days</span>
            </div>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};