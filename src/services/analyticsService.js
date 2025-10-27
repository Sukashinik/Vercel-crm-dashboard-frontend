import API from "./api";

export const analyticsService = {
  getAllAnalytics: () => API.get("/analytics/all"),
  getKpis: () => API.get("/analytics/kpis"),
  saveAnalytics: (data) => API.post("/analytics/save", data),
  deleteAnalytics: (id) => API.delete(`/analytics/delete/${id}`),
  
  // Enhanced methods for better data handling
  getAnalyticsByDateRange: (startDate, endDate) => 
    API.get(`/analytics/range?start=${startDate}&end=${endDate}`),
  
  getAnalyticsTrends: (timeRange = '12m') => 
    API.get(`/analytics/trends?range=${timeRange}`),
    
  exportAnalytics: (format = 'csv', timeRange = '12m') => 
    API.get(`/analytics/export?format=${format}&range=${timeRange}`, {
      responseType: 'blob'
    }),
    
  // Real-time data with retry logic
  getKpisWithRetry: async (maxRetries = 3) => {
    let lastError;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await API.get("/analytics/kpis");
        return response;
      } catch (error) {
        lastError = error;
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        }
      }
    }
    throw lastError;
  }
};

export const {
  getAllAnalytics,
  getKpis,
  saveAnalytics,
  deleteAnalytics,
  getAnalyticsByDateRange,
  getAnalyticsTrends,
  exportAnalytics,
  getKpisWithRetry
} = analyticsService;