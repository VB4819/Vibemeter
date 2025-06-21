import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Badge from '@/components/ui/badge';
import { useEmployeeData } from '@/hooks/useEmployeeData';
import { Users, TrendingUp, AlertTriangle, CheckCircle, Activity, Target } from 'lucide-react';

interface EmployeeCardProps {
  employee: {
    employee_id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    engagement_score: number;
    performance_rating: number;
    is_verified: boolean;
    risk_category: string;
  };
}

const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee }) => {
  const getRiskColor = (category: string) => {
    switch (category) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'default';
    }
  };

  const getRiskIcon = (category: string) => {
    switch (category) {
      case 'high': return <AlertTriangle className="h-4 w-4" />;
      case 'medium': return <Activity className="h-4 w-4" />;
      case 'low': return <CheckCircle className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">{employee.name}</CardTitle>
            <p className="text-sm text-gray-500">{employee.position}</p>
          </div>
          <Badge variant={getRiskColor(employee.risk_category)} className="flex items-center gap-1">
            {getRiskIcon(employee.risk_category)}
            {employee.risk_category} risk
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Department:</span>
            <span className="text-sm font-medium">{employee.department}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Email:</span>
            <span className="text-sm font-medium">{employee.email}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Engagement Score:</span>
            <span className="text-sm font-bold text-blue-600">{employee.engagement_score.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Performance Rating:</span>
            <span className="text-sm font-bold text-green-600">{employee.performance_rating.toFixed(1)}/5.0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Status:</span>
            <Badge variant={employee.is_verified ? "default" : "secondary"}>
              {employee.is_verified ? "Verified" : "Pending"}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const EmployeeDashboard: React.FC = () => {
  const { 
    employees, 
    dashboardStats, 
    riskCategorization, 
    loading, 
    error,
    fetchAllEmployees,
    fetchDashboardStats,
    fetchRiskCategorization
  } = useEmployeeData();

  useEffect(() => {
    fetchAllEmployees();
    fetchDashboardStats();
    fetchRiskCategorization();
  }, [fetchAllEmployees, fetchDashboardStats, fetchRiskCategorization]);

  const getRiskColor = (category: string) => {
    switch (category) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading employee data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
          <h3 className="text-lg font-medium text-red-800">Error Loading Data</h3>
        </div>
        <p className="mt-2 text-sm text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Dashboard Stats */}
      {dashboardStats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.total_employees}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Engagement</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.engagement_score.toFixed(1)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Target className="h-8 w-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Performance</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.performance_score.toFixed(1)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Attendance</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.attendance_rate.toFixed(1)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Surveys</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.active_surveys}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-red-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Actions</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.pending_actions}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Risk Categorization */}
      {riskCategorization && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Employee Risk Categories</h2>
          
          {/* High Risk Employees */}
          <div>
            <h3 className="text-lg font-semibold text-red-700 mb-4 flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              High Risk Employees ({riskCategorization.high_risk_employees.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {riskCategorization.high_risk_employees.map((employee) => (
                <EmployeeCard key={employee.employee_id} employee={employee} />
              ))}
            </div>
          </div>

          {/* Medium Risk Employees */}
          <div>
            <h3 className="text-lg font-semibold text-orange-700 mb-4 flex items-center">
              <Activity className="h-5 w-5 mr-2" />
              Medium Risk Employees ({riskCategorization.medium_risk_employees.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {riskCategorization.medium_risk_employees.map((employee) => (
                <EmployeeCard key={employee.employee_id} employee={employee} />
              ))}
            </div>
          </div>

          {/* Low Risk Employees */}
          <div>
            <h3 className="text-lg font-semibold text-green-700 mb-4 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Low Risk Employees ({riskCategorization.low_risk_employees.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {riskCategorization.low_risk_employees.map((employee) => (
                <EmployeeCard key={employee.employee_id} employee={employee} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* All Employees Table View */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">All Employees</h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {employees.map((employee) => (
                    <tr key={employee.employee_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                          <div className="text-sm text-gray-500">{employee.employee_id}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.department}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.position}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.engagement_score.toFixed(1)}%</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.performance_rating.toFixed(1)}/5.0</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={getRiskColor(employee.risk_category)}>
                          {employee.risk_category}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={employee.is_verified ? "default" : "secondary"}>
                          {employee.is_verified ? "Verified" : "Pending"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
