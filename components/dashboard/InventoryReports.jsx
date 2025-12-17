import React from 'react';
import { MetricCard } from '../ui/MetricCard';
import { ChartContainer, ProgressRing, StatusIndicator, TrendCard, CustomTooltip, COLORS } from '../ui/Charts';
import { Package, AlertTriangle, RotateCcw, TrendingDown } from 'lucide-react';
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
  AreaChart,
  Area,
  ComposedChart,
  Line
} from 'recharts';

export const InventoryReports = () => {
  const inventoryMetrics = [
    {
      title: 'Total Inventory Value',
      value: '$3.2M',
      change: { value: 7.8, isPositive: true, period: 'last month' },
      color: 'purple',
      icon: <Package className="w-5 h-5" />
    },
    {
      title: 'Inventory Turnover',
      value: '8.4x',
      subtitle: 'Times per year',
      change: { value: 12.3, isPositive: true, period: 'last quarter' },
      color: 'emerald',
      icon: <RotateCcw className="w-5 h-5" />
    },
    {
      title: 'Slow Moving Items',
      value: '247',
      subtitle: 'Items > 90 days',
      change: { value: -15.2, isPositive: true, period: 'last month' },
      color: 'orange',
      icon: <TrendingDown className="w-5 h-5" />
    },
    {
      title: 'Stock Out Risk',
      value: '18',
      subtitle: 'Items below safety stock',
      change: { value: 22.1, isPositive: false, period: 'last week' },
      color: 'red',
      icon: <AlertTriangle className="w-5 h-5" />
    }
  ];

  const inventoryByPlantData = [
    { plant: 'Plant 1', rawMaterial: 1245000, components: 567000, finished: 234000 },
    { plant: 'Plant 2', rawMaterial: 890000, components: 445000, finished: 178000 },
    { plant: 'Plant 3', rawMaterial: 1567000, components: 678000, finished: 289000 }
  ];

  const agingAnalysisData = [
    { category: '0-30 days', value: 45, amount: 1450000 },
    { category: '31-60 days', value: 28, amount: 890000 },
    { category: '61-90 days', value: 18, amount: 567000 },
    { category: '90+ days', value: 9, amount: 234000 }
  ];

  const turnoverData = [
    { month: 'Jan', turnover: 8.2, value: 3200000 },
    { month: 'Feb', turnover: 7.8, value: 3150000 },
    { month: 'Mar', turnover: 8.5, value: 3300000 },
    { month: 'Apr', turnover: 8.1, value: 3250000 },
    { month: 'May', turnover: 8.7, value: 3400000 },
    { month: 'Jun', turnover: 8.4, value: 3350000 }
  ];

  const stockLevelData = [
    {
      category: 'Raw Materials',
      current: 2456,
      safety: 2000,
      max: 3000,
      status: 'Normal'
    },
    {
      category: 'Components',
      current: 1234,
      safety: 1500,
      max: 2000,
      status: 'Below Safety'
    },
    {
      category: 'Finished Goods',
      current: 567,
      safety: 400,
      max: 800,
      status: 'Normal'
    },
    {
      category: 'MRO Items',
      current: 890,
      safety: 600,
      max: 1200,
      status: 'Overstocked'
    }
  ];

  const scrapData = [
    {
      reason: 'Quality Defect',
      value: 45000,
      percentage: 42.5
    },
    {
      reason: 'Damage in Transit',
      value: 28000,
      percentage: 26.4
    },
    {
      reason: 'Expired Material',
      value: 18500,
      percentage: 17.5
    },
    {
      reason: 'Machine Malfunction',
      value: 14500,
      percentage: 13.6
    }
  ];

  const movementTrendData = [
    { week: 'W1', inbound: 145000, outbound: 132000, net: 13000 },
    { week: 'W2', inbound: 167000, outbound: 154000, net: 13000 },
    { week: 'W3', inbound: 134000, outbound: 148000, net: -14000 },
    { week: 'W4', inbound: 189000, outbound: 176000, net: 13000 }
  ];

  const [activeView, setActiveView] = React.useState('inventory');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {inventoryMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Stock Level Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {stockLevelData.map((item, index) => (
          <div key={index} className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">{item.category}</h3>
            <div className="flex justify-center mb-4">
              <ProgressRing
                value={item.current}
                max={item.max}
                label="Stock Level"
                color={
                  item.status === 'Normal' ? COLORS.success[0] :
                  item.status === 'Below Safety' ? COLORS.danger[0] :
                  COLORS.warning[0]
                }
                size={80}
              />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Current:</span>
                <span className="font-medium">{item.current.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Safety:</span>
                <span className="font-medium">{item.safety.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Status:</span>
                <span className={`font-medium ${
                  item.status === 'Normal' ? 'text-emerald-600' :
                  item.status === 'Below Safety' ? 'text-red-600' :
                  'text-orange-600'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Inventory Analysis Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Inventory by Plant" 
          subtitle="Material distribution across manufacturing plants"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inventoryByPlantData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="plant" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="rawMaterial" stackId="a" fill={COLORS.primary[0]} name="Raw Material" />
              <Bar dataKey="components" stackId="a" fill={COLORS.success[0]} name="Components" />
              <Bar dataKey="finished" stackId="a" fill={COLORS.warning[0]} name="Finished Goods" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer 
          title="Aging Analysis" 
          subtitle="Inventory distribution by aging buckets"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={agingAnalysisData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ category, value }) => `${category}: ${value}%`}
              >
                {agingAnalysisData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.mixed[index % COLORS.mixed.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Turnover and Movement Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Inventory Turnover Trend" 
          subtitle="Monthly turnover rate and inventory value"
          height={300}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={turnoverData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis yAxisId="left" stroke="#6B7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar yAxisId="right" dataKey="value" fill={COLORS.primary[1]} name="Inventory Value ($)" />
              <Line yAxisId="left" type="monotone" dataKey="turnover" stroke={COLORS.success[0]} strokeWidth={3} name="Turnover Rate" />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer 
          title="Material Movement" 
          subtitle="Weekly inbound vs outbound material flow"
          height={300}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={movementTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="inbound" fill={COLORS.success[0]} name="Inbound" />
              <Bar dataKey="outbound" fill={COLORS.danger[0]} name="Outbound" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Scrap Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Scrap Analysis</h3>
            <div className="space-y-3">
              {scrapData.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-700">{item.reason}</p>
                    <p className="text-sm text-slate-500">{item.percentage}%</p>
                  </div>
                  <p className="font-bold text-slate-900">${item.value.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ChartContainer 
            title="Critical Stock Alerts" 
            subtitle="Items requiring immediate attention"
            height={300}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
              <div className="bg-red-50 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-3">Below Safety Stock</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-red-700">Aluminum Sheets</span>
                    <span className="text-sm font-medium text-red-800">890 units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-red-700">Electric Motors</span>
                    <span className="text-sm font-medium text-red-800">23 units</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-red-700">Hydraulic Pumps</span>
                    <span className="text-sm font-medium text-red-800">67 units</span>
                  </div>
                </div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <h4 className="font-semibold text-orange-800 mb-3">Slow Moving Items</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-orange-700">Bearing Assembly</span>
                    <span className="text-sm font-medium text-orange-800">120+ days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-orange-700">Control Valves</span>
                    <span className="text-sm font-medium text-orange-800">95+ days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-orange-700">Specialty Tools</span>
                    <span className="text-sm font-medium text-orange-800">87+ days</span>
                  </div>
                </div>
              </div>
            </div>
          </ChartContainer>
        </div>
      </div>
    </div>
  );
};
