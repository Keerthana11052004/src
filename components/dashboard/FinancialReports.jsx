import React from 'react';
import { MetricCard } from '../ui/MetricCard';
import { ChartContainer, ProgressRing, TrendCard, CustomTooltip, COLORS } from '../ui/Charts';
import { DollarSign, TrendingUp, CreditCard, AlertCircle } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  ComposedChart,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const FinancialReports = () => {
  const financialMetrics = [
    {
      title: 'Total Revenue',
      value: '$4.2M',
      change: { value: 14.7, isPositive: true, period: 'last quarter' },
      color: 'emerald',
      icon: <DollarSign className="w-5 h-5" />
    },
    {
      title: 'Net Profit Margin',
      value: '18.3%',
      change: { value: 2.4, isPositive: true, period: 'last month' },
      color: 'blue',
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      title: 'Outstanding Receivables',
      value: '$687K',
      change: { value: -8.9, isPositive: true, period: 'last month' },
      color: 'orange',
      icon: <CreditCard className="w-5 h-5" />
    },
    {
      title: 'Outstanding Payables',
      value: '$423K',
      change: { value: 12.1, isPositive: false, period: 'last month' },
      color: 'red',
      icon: <AlertCircle className="w-5 h-5" />
    }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 3800000, profit: 684000, margin: 18.0 },
    { month: 'Feb', revenue: 4100000, profit: 738000, margin: 18.0 },
    { month: 'Mar', revenue: 3900000, profit: 702000, margin: 18.0 },
    { month: 'Apr', revenue: 4300000, profit: 817000, margin: 19.0 },
    { month: 'May', revenue: 4500000, profit: 855000, margin: 19.0 },
    { month: 'Jun', revenue: 4200000, profit: 798000, margin: 19.0 }
  ];

  const cashFlowData = [
    { month: 'Jan', operating: 650000, investing: -120000, financing: -45000 },
    { month: 'Feb', operating: 720000, investing: -89000, financing: -52000 },
    { month: 'Mar', operating: 680000, investing: -156000, financing: -48000 },
    { month: 'Apr', operating: 780000, investing: -98000, financing: -55000 },
    { month: 'May', operating: 820000, investing: -134000, financing: -62000 },
    { month: 'Jun', operating: 750000, investing: -112000, financing: -58000 }
  ];

  const balanceSheetData = [
    {
      category: 'Current Assets',
      amount: 2450000,
      percentage: 35.2
    },
    {
      category: 'Fixed Assets',
      amount: 3200000,
      percentage: 46.0
    },
    {
      category: 'Intangible Assets',
      amount: 890000,
      percentage: 12.8
    },
    {
      category: 'Other Assets',
      amount: 420000,
      percentage: 6.0
    }
  ];

  const receivablesAgingData = [
    {
      bucket: 'Current',
      amount: 345000,
      percentage: 50.2
    },
    {
      bucket: '1-30 days',
      amount: 189000,
      percentage: 27.5
    },
    {
      bucket: '31-60 days',
      amount: 98000,
      percentage: 14.3
    }
  ];

  const plantProfitabilityData = [
    {
      plant: 'Plant 1',
      revenue: 1680000,
      costs: 1387000,
      profit: 293000,
      margin: 17.4
    },
    {
      plant: 'Plant 2',
      revenue: 1345000,
      costs: 1143000,
      profit: 202000,
      margin: 15.0
    },
    {
      plant: 'Plant 3',
      revenue: 1175000,
      costs: 990000,
      profit: 185000,
      margin: 15.7
    }
  ];
  const [activeView, setActiveView] = React.useState('gl_analysis');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financialMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Revenue and Profitability */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer
          title="Revenue & Profit Trend"
          subtitle="Monthly revenue and profit performance"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis yAxisId="left" stroke="#6B7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar yAxisId="left" dataKey="revenue" fill={COLORS.primary[0]} name="Revenue ($)" />
              <Line yAxisId="right" type="monotone" dataKey="margin" stroke={COLORS.success[0]} strokeWidth={3} name="Profit Margin (%)" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer
          title="Cash Flow Analysis"
          subtitle="Operating, investing, and financing cash flows"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashFlowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="operating" fill={COLORS.success[0]} name="Operating" />
              <Bar dataKey="investing" fill={COLORS.danger[0]} name="Investing" />
              <Bar dataKey="financing" fill={COLORS.warning[0]} name="Financing" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Plant Profitability */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plantProfitabilityData.map((plant, index) => (
          <div key={index} className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">{plant.plant}</h3>
            <div className="flex justify-center mb-4">
              <ProgressRing
                value={plant.margin}
                max={25}
                label="Profit Margin"
                color={plant.margin >= 17 ? COLORS.success[0] : plant.margin >= 15 ? COLORS.warning[0] : COLORS.danger[0]}
                size={100}
              />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Revenue:</span>
                <span className="font-medium">${plant.revenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Costs:</span>
                <span className="font-medium">${plant.costs.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Profit:</span>
                <span className="font-medium text-emerald-600">${plant.profit.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Balance Sheet and Receivables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer
          title="Balance Sheet Composition"
          subtitle="Asset distribution across categories"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={balanceSheetData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="amount"
                label={({ category, percentage }) => `${category}: ${percentage}%`}
              >
                {balanceSheetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.mixed[index % COLORS.mixed.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer
          title="Receivables Aging"
          subtitle="Outstanding receivables by aging bucket"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={receivablesAgingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="bucket" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" fill={COLORS.primary[0]} name="Amount (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
    </div>
  );
};

