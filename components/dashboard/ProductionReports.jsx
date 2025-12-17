import React from 'react';
import { MetricCard } from '../ui/MetricCard';
import { ChartContainer, ProgressRing, TrendCard, CustomTooltip, COLORS } from '../ui/Charts';
import { Factory, Clock, AlertCircle, CheckCircle } from 'lucide-react';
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export const ProductionReports = () => {
  const productionMetrics = [
    {
      title: 'Production Output',
      value: '12,847',
      subtitle: 'Units this month',
      change: { value: 15.3, isPositive: true, period: 'last month' },
      color: 'blue',
      icon: <Factory className="w-5 h-5" />
    },
    {
      title: 'Efficiency Rate',
      value: '94.2%',
      change: { value: 2.8, isPositive: true, period: 'last week' },
      color: 'emerald',
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      title: 'Downtime Hours',
      value: '23.5',
      subtitle: 'Hours this week',
      change: { value: -18.7, isPositive: true, period: 'last week' },
      color: 'red',
      icon: <AlertCircle className="w-5 h-5" />
    },
    {
      title: 'Avg. Cycle Time',
      value: '4.2h',
      change: { value: -5.1, isPositive: true, period: 'last month' },
      color: 'purple',
      icon: <Clock className="w-5 h-5" />
    }
  ];

  const plantEfficiencyData = [
    { plant: 'Plant 1', efficiency: 94.2, target: 95, output: 4250, downtime: 8.5 },
    { plant: 'Plant 2', efficiency: 91.8, target: 95, output: 3890, downtime: 12.3 },
    { plant: 'Plant 3', efficiency: 96.5, target: 95, output: 4680, downtime: 5.2 }
  ];

  const productionTrendData = [
    { week: 'W1', planned: 12000, actual: 11450, efficiency: 95.4 },
    { week: 'W2', planned: 12500, actual: 11890, efficiency: 95.1 },
    { week: 'W3', planned: 11800, actual: 11234, efficiency: 95.2 },
    { week: 'W4', planned: 13000, actual: 12456, efficiency: 95.8 }
  ];

  const downtimeAnalysisData = [
    {
      reason: 'Maintenance',
      hours: 8.5,
      percentage: 36.2
    },
    {
      reason: 'Material Shortage',
      hours: 6.2,
      percentage: 26.4
    },
    {
      reason: 'Equipment Failure',
      hours: 4.8,
      percentage: 20.4
    },
    {
      reason: 'Quality Issues',
      hours: 2.3,
      percentage: 9.8
    },
    {
      reason: 'Other',
      hours: 1.7,
      percentage: 7.2
    }
  ];

  const qualityMetricsData = [
    { metric: 'Defect Rate', value: 2.1, fullMark: 5 },
    { metric: 'First Pass Yield', value: 96.8, fullMark: 100 },
    { metric: 'Rework Rate', value: 1.8, fullMark: 5 },
    { metric: 'Customer Returns', value: 0.3, fullMark: 2 },
    { metric: 'On-Time Delivery', value: 94.5, fullMark: 100 }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {productionMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Plant Efficiency Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plantEfficiencyData.map((plant, index) => (
          <div key={index} className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">{plant.plant}</h3>
            <div className="flex justify-center mb-4">
              <ProgressRing
                value={plant.efficiency}
                max={100}
                label="Efficiency"
                color={plant.efficiency >= plant.target ? COLORS.success[0] : COLORS.warning[0]}
                size={100}
              />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Target:</span>
                <span className="font-medium">{plant.target}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Output:</span>
                <span className="font-medium">{plant.output.toLocaleString()} units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Downtime:</span>
                <span className="font-medium">{plant.downtime}h</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Production Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Production vs Target" 
          subtitle="Weekly planned vs actual production output"
          height={300}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={productionTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="planned" fill={COLORS.primary[1]} name="Planned" />
              <Bar dataKey="actual" fill={COLORS.success[0]} name="Actual" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer 
          title="Downtime Analysis" 
          subtitle="Root cause analysis of production downtime"
          height={300}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={downtimeAnalysisData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" stroke="#6B7280" />
              <YAxis dataKey="reason" type="category" stroke="#6B7280" width={100} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="hours" fill={COLORS.danger[0]} name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Quality Metrics Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer 
          title="Quality Performance Radar" 
          subtitle="Multi-dimensional quality metrics analysis"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={qualityMetricsData}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Radar
                name="Current Performance"
                dataKey="value"
                stroke={COLORS.primary[0]}
                fill={COLORS.primary[0]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer 
          title="Efficiency Trend" 
          subtitle="Weekly efficiency performance across all plants"
          height={350}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={productionTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" />
              <YAxis domain={[90, 100]} stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke={COLORS.success[0]} 
                strokeWidth={3}
                dot={{ fill: COLORS.success[0], strokeWidth: 2, r: 6 }}
                name="Efficiency (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Production Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Shift Performance</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
              <span className="font-medium text-emerald-800">Day Shift</span>
              <span className="text-emerald-600 font-bold">96.2%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="font-medium text-blue-800">Evening Shift</span>
              <span className="text-blue-600 font-bold">93.8%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
              <span className="font-medium text-orange-800">Night Shift</span>
              <span className="text-orange-600 font-bold">91.5%</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Equipment Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Operational</span>
              <span className="text-emerald-600 font-bold">24/26</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Maintenance</span>
              <span className="text-orange-600 font-bold">2/26</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Down</span>
              <span className="text-red-600 font-bold">0/26</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 mt-4">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '92.3%' }}></div>
            </div>
            <p className="text-sm text-slate-600 text-center">92.3% Availability</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Today's Targets</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Production Target</span>
              <span className="font-bold">12,500 units</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Current Output</span>
              <span className="text-emerald-600 font-bold">11,847 units</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Achievement</span>
              <span className="text-emerald-600 font-bold">94.8%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 mt-4">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '94.8%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
