import { useState, useEffect, useCallback, useRef } from 'react';
import { getKpis, getAllAnalytics, getKpisWithRetry } from '../services/analyticsService';

export const useAnalytics = (timeRange = '12m', autoRefresh = true) => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  
  const intervalRef = useRef(null);
  const retryTimeoutRef = useRef(null);

  const generateTimeSeriesData = useCallback((baseValue, months = 12, growth = 0.08) => {
    const data = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < months; i++) {
      const value = baseValue * Math.pow(1 + growth, i) * (0.9 + Math.random() * 0.2);
      data.push({
        month: monthNames[i % 12],
        value: Math.round(value),
        date: new Date(2024, i, 1).toISOString()
      });
    }
    return data;
  }, []);

  const transformBackendData = useCallback((backendData, historicalRecords = []) => {
    const current = backendData || {};
    const baseRevenue = current.totalSales || 250000;
    const baseCustomers = current.totalCustomers || 150;
    
    // Calculate growth rates from historical data
    const revenueGrowth = historicalRecords.length > 1 ? 
      ((current.totalSales - historicalRecords[0].totalSales) / historicalRecords[0].totalSales * 100) : 18.2;
    const customerGrowth = historicalRecords.length > 1 ? 
      ((current.totalCustomers - historicalRecords[0].totalCustomers) / historicalRecords[0].totalCustomers * 100) : 12.5;

    const monthsToShow = timeRange === '12m' ? 12 : timeRange === '3m' ? 3 : timeRange === '30d' ? 1 : 1;

    return {
      conversionRates: {
        leadToCustomer: Math.min(85, Math.max(15, (current.closedDeals / current.activeUsers * 100) || 25)),
        demoToSale: Math.min(75, Math.max(20, (current.closedDeals / current.totalCustomers * 100) || 45)),
        quoteToClose: Math.min(90, Math.max(30, 60 + Math.random() * 20)),
        overallConversion: Math.min(50, Math.max(15, (current.closedDeals / current.activeUsers * 100) || 35))
      },
      activityMetrics: {
        calls: current.activeUsers || 0,
        emails: current.closedDeals * 2 || 0,
        meetings: Math.floor((current.totalCustomers || 0) * 0.3),
        supportTickets: Math.floor((current.totalCustomers || 0) * 0.1),
        totalInteractions: (current.activeUsers || 0) + (current.closedDeals * 2 || 0) + Math.floor((current.totalCustomers || 0) * 0.4),
        interactionGrowth: Math.max(5, Math.min(25, 15.2 + (Math.random() - 0.5) * 10))
      },
      revenueData: generateTimeSeriesData(baseRevenue / 12, monthsToShow),
      customerGrowth: generateTimeSeriesData(baseCustomers / 12, monthsToShow, 0.12),
      kpis: {
        totalRevenue: current.totalSales || 0,
        totalCustomers: current.totalCustomers || 0,
        activeUsers: current.activeUsers || 0,
        closedDeals: current.closedDeals || 0,
        avgDealSize: current.totalSales && current.closedDeals ? (current.totalSales / current.closedDeals) : 45200,
        revenueGrowth,
        customerGrowth,
        reportDate: current.reportDate || new Date().toISOString().split('T')[0]
      }
    };
  }, [generateTimeSeriesData, timeRange]);

  const fetchAnalyticsData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    
    try {
      const [kpisResponse, historicalResponse] = await Promise.all([
        getKpisWithRetry(3),
        getAllAnalytics().catch(() => ({ data: [] }))
      ]);
      
      const historicalRecords = Array.isArray(historicalResponse.data) ? historicalResponse.data : [];
      setHistoricalData(historicalRecords);
      
      if (kpisResponse.data && typeof kpisResponse.data === 'object') {
        const transformedData = transformBackendData(kpisResponse.data, historicalRecords);
        setAnalyticsData(transformedData);
      } else {
        const transformedData = transformBackendData(null, historicalRecords);
        setAnalyticsData(transformedData);
      }
      
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      setError('Failed to load analytics data. Using sample data.');
      
      // Fallback data
      const fallbackData = transformBackendData({
        totalSales: 250000,
        totalCustomers: 150,
        activeUsers: 85,
        closedDeals: 42
      });
      setAnalyticsData(fallbackData);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [transformBackendData]);

  const retryFetch = useCallback(() => {
    if (retryTimeoutRef.current) {
      clearTimeout(retryTimeoutRef.current);
    }
    
    retryTimeoutRef.current = setTimeout(() => {
      fetchAnalyticsData(true);
    }, 5000); // Retry after 5 seconds
  }, [fetchAnalyticsData]);

  // Initial data fetch
  useEffect(() => {
    fetchAnalyticsData();
  }, [fetchAnalyticsData]);

  // Auto-refresh setup
  useEffect(() => {
    if (autoRefresh && !loading) {
      intervalRef.current = setInterval(() => {
        fetchAnalyticsData(true);
      }, 300000); // Refresh every 5 minutes
      
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [fetchAnalyticsData, autoRefresh, loading]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, []);

  const refreshData = useCallback(() => {
    fetchAnalyticsData(true);
  }, [fetchAnalyticsData]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    analyticsData,
    historicalData,
    loading,
    refreshing,
    error,
    lastUpdated,
    refreshData,
    retryFetch,
    clearError
  };
};

export default useAnalytics;