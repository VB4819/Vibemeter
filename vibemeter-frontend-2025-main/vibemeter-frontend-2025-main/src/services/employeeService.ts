/**
 * Employee data service for fetching employee information and metrics
 */

export interface Employee {
  employee_id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  engagement_score: number;
  performance_rating: number;
  is_verified: boolean;
  profile_picture: string;
  risk_category: string;
}

export interface EmployeeMetrics {
  employee_id: string;
  weekly_hours: number;
  productivity_score: number;
  collaboration_score: number;
  wellbeing_score: number;
  attendance_rate: number;
}

export interface DashboardStats {
  total_employees: number;
  engagement_score: number;
  performance_score: number;
  attendance_rate: number;
  active_surveys: number;
  pending_actions: number;
}

export interface EmployeeRiskCategorization {
  high_risk_employees: Employee[];
  medium_risk_employees: Employee[];
  low_risk_employees: Employee[];
}

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

class EmployeeService {
  /**
   * Fetch all employees
   */
  async getAllEmployees(): Promise<Employee[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/employees`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  }

  /**
   * Fetch a specific employee by ID
   */
  async getEmployeeById(employeeId: string): Promise<Employee> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/employees/${employeeId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching employee ${employeeId}:`, error);
      throw error;
    }
  }

  /**
   * Fetch employee metrics by ID
   */
  async getEmployeeMetrics(employeeId: string): Promise<EmployeeMetrics> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/employees/${employeeId}/metrics`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching metrics for employee ${employeeId}:`, error);
      throw error;
    }
  }

  /**
   * Fetch employees categorized by risk level
   */
  async getEmployeeRiskCategorization(): Promise<EmployeeRiskCategorization> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/employees/risk-categorization`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching employee risk categorization:', error);
      throw error;
    }
  }

  /**
   * Fetch dashboard statistics
   */
  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/dashboard/stats`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  }

  /**
   * Fetch employee dashboard data
   */
  async getEmployeeDashboardData(employeeId: string): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/dashboard/employee/${employeeId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching dashboard data for employee ${employeeId}:`, error);
      throw error;
    }
  }
}

export const employeeService = new EmployeeService();
