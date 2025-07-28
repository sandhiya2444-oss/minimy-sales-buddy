export interface SaleItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
  timestamp: Date;
  category?: string;
}

export interface DailySummary {
  date: string;
  totalSales: number;
  totalRevenue: number;
  itemCount: number;
  topSellingItem?: string;
}

export interface ProductStats {
  name: string;
  totalQuantity: number;
  totalRevenue: number;
  salesCount: number;
}