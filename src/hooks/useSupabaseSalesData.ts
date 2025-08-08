import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { SaleItem, DailySummary, ProductStats } from '@/types/sales';

export const useSupabaseSalesData = () => {
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load data from Supabase on mount
  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('sales')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching sales:', error);
        return;
      }

      // Transform Supabase data to match SaleItem interface
      const transformedSales: SaleItem[] = data.map(sale => ({
        id: sale.id,
        name: sale.customer_name, // Using customer_name as item name
        quantity: 1, // Default quantity since not in DB schema
        price: Number(sale.amount),
        total: Number(sale.amount),
        timestamp: new Date(sale.created_at)
      }));

      setSales(transformedSales);
    } catch (error) {
      console.error('Error fetching sales:', error);
    } finally {
      setLoading(false);
    }
  };

  const addSale = async (item: Omit<SaleItem, 'id' | 'timestamp' | 'total'>) => {
    try {
      const total = item.quantity * item.price;
      
      const { data, error } = await supabase
        .from('sales')
        .insert({
          customer_name: item.name,
          amount: total,
          payment_method: 'cash',
          notes: `${item.quantity}x ${item.name} @ ₹${item.price} each`
        })
        .select()
        .single();

      if (error) {
        console.error('Error adding sale:', error);
        throw error;
      }

      // Add to local state
      const newSale: SaleItem = {
        id: data.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: total,
        timestamp: new Date(data.created_at)
      };

      setSales(prev => [newSale, ...prev]);
      return newSale;
    } catch (error) {
      console.error('Error adding sale:', error);
      throw error;
    }
  };

  const deleteSale = async (id: string) => {
    try {
      const { error } = await supabase
        .from('sales')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting sale:', error);
        throw error;
      }

      // Remove from local state
      setSales(prev => prev.filter(sale => sale.id !== id));
    } catch (error) {
      console.error('Error deleting sale:', error);
      throw error;
    }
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
    loading,
    addSale,
    deleteSale,
    getTodaysSales,
    getDailySummary,
    getProductStats,
    getWeeklySummary,
    getMonthlySummary,
    getYearlySummary,
    fetchSales
  };
};