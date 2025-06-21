import { useState, useEffect, useCallback } from 'react';
import { 
  Employee, 
  EmployeeMetrics, 
  DashboardStats, 
  EmployeeRiskCategorization,
  employeeService 
} from '@/services/employeeService';

export const useEmployeeData = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [riskCategorization, setRiskCategorization] = useState<EmployeeRiskCategorization | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAllEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDashboardStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeService.getDashboardStats();
      setDashboardStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRiskCategorization = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeService.getEmployeeRiskCategorization();
      setRiskCategorization(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch risk categorization');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    employees,
    dashboardStats,
    riskCategorization,
    loading,
    error,
    fetchAllEmployees,
    fetchDashboardStats,
    fetchRiskCategorization,
    refreshData: () => {
      fetchAllEmployees();
      fetchDashboardStats();
      fetchRiskCategorization();
    }
  };
};

export const useEmployeeMetrics = (employeeId: string | null) => {
  const [metrics, setMetrics] = useState<EmployeeMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeService.getEmployeeMetrics(id);
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch employee metrics');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (employeeId) {
      fetchMetrics(employeeId);
    }
  }, [employeeId, fetchMetrics]);

  return {
    metrics,
    loading,
    error,
    refetch: employeeId ? () => fetchMetrics(employeeId) : null
  };
};
