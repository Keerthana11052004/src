import React from 'react';
import { MetricCard } from '../ui/MetricCard';
import { ChartContainer, ProgressRing, StatusIndicator, CustomTooltip, COLORS } from '../ui/Charts';
import { ShoppingCart, Users, DollarSign, Clock } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line
} from 'recharts';

export const PurchasingReports = () => {
  const purchasingMetrics = [
    {
      title: 'Total Purchases',
      value: '$1.8M',
      change: { value: 9.2, isPositive: true, period: 'last month' },
      color: 'orange',
      icon: <ShoppingCart className="w-5 h-5" />
    },
    {
      title: 'Active Vendors',
      value: '156',
      change: { value: 5.8, isPositive: true, period: 'last quarter' },
      color: 'purple',
      icon: <Users className="w-5 h-5" />
    },
    {
      title: 'Cost Savings',
      value: '$124K',
      subtitle: 'YTD savings',
      change: { value: 18.5, isPositive: true, period: 'last year' },
      color: 'emerald',
      icon: <DollarSign className="w-5 h-5" />
    },
    {
      title: 'Avg. Lead Time',
      value: '12.5',
      subtitle: 'Days',
      change: { value: -8.3, isPositive: true, period: 'last quarter' },
      color: 'blue',
      icon: <Clock className="w-5 h-5" />
    }
  ];

  const spendAnalysisData = [
    { category: 'Raw Materials', spend: 678000, percentage: 42.3, orders: 145 },
    { category: 'Components', spend: 445000, percentage: 27.8, orders: 89 },
    { category: 'MRO', spend: 234000, percentage: 14.6, orders: 167 },
    { category: 'Services', spend: 167000, percentage: 10.4, orders: 45 },
    { category: 'Capital Equipment', spend: 78000, percentage: 4.9, orders: 12 }
  ];

  const vendorPerformanceRadarData = [
    {
      vendor: 'Steel Supply Co.',
      onTime: 94,
      quality: 98,
      cost: 85,
      service: 92,
      compliance: 96
    },
    {
      vendor: 'Component Systems',
      onTime: 91,
      quality: 96,
      cost: 88,
      service: 89,
      compliance: 94
    },
    {
      vendor: 'Industrial Supplies',
      onTime: 87,
      quality: 94,
      cost: 92,
      service: 85,
      compliance: 91
    }
  ];

  const orderStatusData = [
    { status: 'Open', count: 234, color: COLORS.warning[0] },
    { status: 'Approved', count: 156, color: COLORS.primary[0] },
    { status: 'Received', count: 189, color: COLORS.success[0] },
    { status: 'Cancelled', count: 23, color: COLORS.danger[0] }
  ];

  const leadTimeData = [
    {
      vendor: 'Steel Supply Co.',
      promised: 10,
      actual: 8.5,
      performance: 115
    },
    {
      vendor: 'Component Systems',
      promised: 14,
      actual: 12.2,
      performance: 113
    },
    {
      vendor: 'Industrial Supplies',
      promised: 18,
      actual: 15.8,
      performance: 112
    },
    {
      vendor: 'Logistics Partners',
      promised: 7,
      actual: 5.2,
      performance: 126
    }
  ];

  const savingsTrendData = [
    { month: 'Jan', savings: 18500, target: 20000 },
    { month: 'Feb', savings: 22300, target: 20000 },
    { month: 'Mar', savings: 19800, target: 20000 },
    { month: 'Apr', savings: 24100, target: 20000 },
    { month: 'May', savings: 21700, target: 20000 },
    { month: 'Jun', savings: 26400, target: 20000 }
  ];

  const topVendorsData = [
    {
      vendor: 'Steel Supply Co.',
      spend: 678000,
      orders: 45,
      onTime: 94.2,
      quality: 98.1
    },
    {
      vendor: 'Component Systems',
      spend: 445000,
      orders: 32,
      onTime: 91.8,
      quality: 96.7
    },
    {
      vendor: 'Industrial Supplies',
      spend: 234000,
      orders: 78,
      onTime: 87.3,
      quality: 94.5
    },
    {
      vendor: 'Logistics Partners',
      spend: 167000,
      orders: 24,
      onTime: 96.5,
      quality: 97.2
    }
  ];

  const totalOrders = orderStatusData.reduce((sum, item) => sum + item.count, 0);

  const [activeView, setActiveView] = React.useState('purchase_orders');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {purchasingMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Spend Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Spend Analysis by Category" 
          subtitle="Purchase distribution across material categories"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={spendAnalysisData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="spend"
                label={({ category, percentage }) => `${category}: ${percentage}%`}
              >
                {spendAnalysisData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.mixed[index % COLORS.mixed.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer 
          title="Cost Savings Trend" 
          subtitle="Monthly cost savings vs target"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={savingsTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="savings" fill={COLORS.success[0]} name="Actual Savings" />
              <Bar dataKey="target" fill={COLORS.primary[1]} name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Order Status and Lead Time */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Order Status Distribution</h3>
          <div className="space-y-3">
            {orderStatusData.map((item, index) => (
              <StatusIndicator
                key={index}
                status={item.status}
                count={item.count}
                total={totalOrders}
                color={item.color}
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <ChartContainer 
            title="Vendor Lead Time Performance" 
            subtitle="Promised vs actual delivery times"
            height={300}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="vendor" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="promised" fill={COLORS.primary[1]} name="Promised (days)" />
                <Bar dataKey="actual" fill={COLORS.success[0]} name="Actual (days)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* Vendor Performance Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Top Vendor Performance Comparison" 
          subtitle="Multi-dimensional vendor performance analysis"
          height={400}
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={[
              { metric: 'On-Time Delivery', 'Steel Supply Co.': 94, 'Component Systems': 91, 'Industrial Supplies': 87 },
              { metric: 'Quality Rating', 'Steel Supply Co.': 98, 'Component Systems': 96, 'Industrial Supplies': 94 },
              { metric: 'Cost Competitiveness', 'Steel Supply Co.': 85, 'Component Systems': 88, 'Industrial Supplies': 92 },
              { metric: 'Service Level', 'Steel Supply Co.': 92, 'Component Systems': 89, 'Industrial Supplies': 85 },
              { metric: 'Compliance', 'Steel Supply Co.': 96, 'Component Systems': 94, 'Industrial Supplies': 91 }
            ]}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Radar
                name="Steel Supply Co."
                dataKey="Steel Supply Co."
                stroke={COLORS.primary[0]}
                fill={COLORS.primary[0]}
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="Component Systems"
                dataKey="Component Systems"
                stroke={COLORS.success[0]}
                fill={COLORS.success[0]}
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="Industrial Supplies"
                dataKey="Industrial Supplies"
                stroke={COLORS.warning[0]}
                fill={COLORS.warning[0]}
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Top Vendor Performance</h3>
          <div className="space-y-4">
            {topVendorsData.map((vendor, index) => (
              <div key={index} className="bg-slate-50 rounded-lg p-4">
                <h4 className="font-medium text-slate-800 mb-3">{vendor.vendor}</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Spend:</span>
                    <span className="font-medium">${vendor.spend.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Orders:</span>
                    <span className="font-medium">{vendor.orders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">On-Time:</span>
                    <span className={`font-medium ${vendor.onTime >= 95 ? 'text-emerald-600' : vendor.onTime >= 90 ? 'text-blue-600' : 'text-orange-600'}`}>
                      {vendor.onTime}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Quality:</span>
                    <span className={`font-medium ${vendor.quality >= 98 ? 'text-emerald-600' : vendor.quality >= 95 ? 'text-blue-600' : 'text-orange-600'}`}>
                      {vendor.quality}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
    </div>
  );
};
