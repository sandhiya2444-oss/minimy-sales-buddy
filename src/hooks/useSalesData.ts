import { useState, useEffect } from 'react';
import { SaleItem, DailySummary, ProductStats } from '@/types/sales';

const STORAGE_KEY = 'minibill-sales';

export const useSalesData = () => {
  const [sales, setSales] = useState<SaleItem[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedSales = localStorage.getItem(STORAGE_KEY);
    if (savedSales) {
      setSales(JSON.parse(savedSales).map((sale: any) => ({
        ...sale,
        timestamp: new Date(sale.timestamp)
      })));
    }
  }, []);

  // Save to localStorage whenever sales change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
  }, [sales]);

  const addSale = (item: Omit<SaleItem, 'id' | 'timestamp' | 'total'>) => {
    const newSale: SaleItem = {
      ...item,
      id: crypto.randomUUID(),
      timestamp: new Date(),
      total: item.quantity * item.price
    };
    setSales(prev => [newSale, ...prev]);
  };

  const deleteSale = (id: string) => {
    setSales(prev => prev.filter(sale => sale.id !== id));
  };

  const getTodaysSales = (): SaleItem[] => {
    const today = new Date().toDateString();
    return sales.filter(sale => sale.timestamp.toDateString() === today);
  };

  const getDailySummary = (date?: Date): DailySummary => {
    const targetDate = (date || new Date()).toDateString();
    const daySales = sales.filter(sale => sale.timestamp.toDateString() === targetDate);
    
    const totalRevenue = daySales.reduce((sum, sale) => sum + sale.total, 0);
    const itemCount = daySales.reduce((sum, sale) => sum + sale.quantity, 0);
    
    // Find top selling item by quantity
    const itemStats = daySales.reduce((acc, sale) => {
      acc[sale.name] = (acc[sale.name] || 0) + sale.quantity;
      return acc;
    }, {} as Record<string, number>);
    
    const topSellingItem = Object.keys(itemStats).reduce((a, b) => 
      itemStats[a] > itemStats[b] ? a : b, ''
    );

    return {
      date: targetDate,
      totalSales: daySales.length,
      totalRevenue,
      itemCount,
      topSellingItem: topSellingItem || undefined
    };
  };

  const getProductStats = (): ProductStats[] => {
    const stats = sales.reduce((acc, sale) => {
      if (!acc[sale.name]) {
        acc[sale.name] = {
          name: sale.name,
          totalQuantity: 0,
          totalRevenue: 0,
          salesCount: 0
        };
      }
      
      acc[sale.name].totalQuantity += sale.quantity;
      acc[sale.name].totalRevenue += sale.total;
      acc[sale.name].salesCount += 1;
      
      return acc;
    }, {} as Record<string, ProductStats>);

    return Object.values(stats).sort((a, b) => b.totalRevenue - a.totalRevenue);
  };

  const getWeeklySummary = () => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weekSales = sales.filter(sale => sale.timestamp >= weekAgo);
    const totalRevenue = weekSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = weekSales.reduce((sum, sale) => sum + sale.quantity, 0);
    
    return {
      totalSales: weekSales.length,
      totalRevenue,
      totalItems,
      averageDaily: totalRevenue / 7
    };
  };

  const getMonthlySummary = () => {
    const now = new Date();
    const monthAgo = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const monthSales = sales.filter(sale => sale.timestamp >= monthAgo);
    const totalRevenue = monthSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = monthSales.reduce((sum, sale) => sum + sale.quantity, 0);
    
    return {
      totalSales: monthSales.length,
      totalRevenue,
      totalItems,
      averageDaily: totalRevenue / now.getDate()
    };
  };

  const getYearlySummary = () => {
    const now = new Date();
    const yearAgo = new Date(now.getFullYear(), 0, 1);
    
    const yearSales = sales.filter(sale => sale.timestamp >= yearAgo);
    const totalRevenue = yearSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalItems = yearSales.reduce((sum, sale) => sum + sale.quantity, 0);
    
    const daysInYear = Math.floor((now.getTime() - yearAgo.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    return {
      totalSales: yearSales.length,
      totalRevenue,
      totalItems,
      averageDaily: totalRevenue / daysInYear
    };
  };

  return {
    sales,
    addSale,
    deleteSale,
    getTodaysSales,
    getDailySummary,
    getProductStats,
    getWeeklySummary,
    getMonthlySummary,
    getYearlySummary
  };
};