import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEmployeeData } from '@/hooks/useEmployeeData';
import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  Target,
  BarChart3,
  PieChart
} from 'lucide-react';

const MetricsOverview: React.FC = () => {
  const { 
    dashboardStats, 
    riskCategorization,
    loading, 
    error,
    fetchDashboardStats,
    fetchRiskCategorization
  } = useEmployeeData();

  useEffect(() => {
    fetchDashboardStats();
    fetchRiskCategorization();
  }, [fetchDashboardStats, fetchRiskCategorization]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-gray-300 rounded"></div>
                <div className="ml-4 space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-20"></div>
                  <div className="h-6 bg-gray-300 rounded w-16"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
          <span className="text-red-700">Failed to load metrics: {error}</span>
        </div>
      </div>
    );
  }

  const riskStats = riskCategorization ? {
    high: riskCategorization.high_risk_employees.length,
    medium: riskCategorization.medium_risk_employees.length,
    low: riskCategorization.low_risk_employees.length
  } : { high: 0, medium: 0, low: 0 };

  const metrics = [
    {
      title: "Total Employees",
      value: dashboardStats?.total_employees || 0,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      title: "Engagement Score",
      value: `${dashboardStats?.engagement_score.toFixed(1) || 0}%`,
      icon: TrendingUp,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      title: "Performance Score",
      value: `${dashboardStats?.performance_score.toFixed(1) || 0}%`,
      icon: Target,
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      title: "Attendance Rate",
      value: `${dashboardStats?.attendance_rate.toFixed(1) || 0}%`,
      icon: CheckCircle,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      title: "High Risk Employees",
      value: riskStats.high,
      icon: AlertTriangle,
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      title: "Medium Risk Employees",
      value: riskStats.medium,
      icon: Activity,
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      title: "Low Risk Employees",
      value: riskStats.low,
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      title: "Active Surveys",
      value: dashboardStats?.active_surveys || 0,
      icon: BarChart3,
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Key Metrics Overview</h2>
        <div className="flex items-center space-x-2">
          <PieChart className="h-5 w-5 text-gray-500" />
          <span className="text-sm text-gray-500">Real-time data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                      <IconComponent className={`h-6 w-6 ${metric.color}`} />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Risk Distribution Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <PieChart className="h-5 w-5 mr-2" />
            Employee Risk Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{riskStats.high}</div>
              <div className="text-sm text-gray-600">High Risk</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-red-500 h-2 rounded-full" 
                  style={{ 
                    width: `${((riskStats.high / (riskStats.high + riskStats.medium + riskStats.low)) * 100)}%` 
                  }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">{riskStats.medium}</div>
              <div className="text-sm text-gray-600">Medium Risk</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full" 
                  style={{ 
                    width: `${((riskStats.medium / (riskStats.high + riskStats.medium + riskStats.low)) * 100)}%` 
                  }}
                ></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{riskStats.low}</div>
              <div className="text-sm text-gray-600">Low Risk</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ 
                    width: `${((riskStats.low / (riskStats.high + riskStats.medium + riskStats.low)) * 100)}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsOverview;
