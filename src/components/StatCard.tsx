import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: 'default' | 'revenue' | 'profit' | 'warning';
  subtitle?: string;
}

export const StatCard = ({ title, value, icon: Icon, variant = 'default', subtitle }: StatCardProps) => {
  const variants = {
    default: "border-primary/20 bg-primary/5",
    revenue: "border-revenue/20 bg-revenue/5",
    profit: "border-profit/20 bg-profit/5", 
    warning: "border-warning/20 bg-warning/5"
  };

  const iconVariants = {
    default: "text-primary",
    revenue: "text-revenue",
    profit: "text-profit",
    warning: "text-warning"
  };

  return (
    <Card className={cn("h-full", variants[variant])}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <Icon className={cn("h-8 w-8", iconVariants[variant])} />
        </div>
      </CardContent>
    </Card>
  );
};