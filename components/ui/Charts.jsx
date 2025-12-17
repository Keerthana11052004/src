import React from 'react';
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
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  RadialBarChart,
  RadialBar
} from 'recharts';

// Color palettes for consistent theming
export const COLORS = {
  primary: ['#3B82F6', '#1D4ED8', '#1E40AF', '#1E3A8A'],
  success: ['#10B981', '#059669', '#047857', '#065F46'],
  warning: ['#F59E0B', '#D97706', '#B45309', '#92400E'],
  danger: ['#EF4444', '#DC2626', '#B91C1C', '#991B1B'],
  purple: ['#8B5CF6', '#7C3AED', '#6D28D9', '#5B21B6'],
  mixed: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4']
};

const indianNumberFormatter =
  typeof Intl !== 'undefined' && typeof Intl.NumberFormat !== 'undefined'
    ? new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
    : null;

const formatTooltipNumber = (value) => {
  if (!Number.isFinite(value)) {
    return '-';
  }

  if (indianNumberFormatter) {
    try {
      return indianNumberFormatter.format(value);
    } catch (error) {
      // Fallback to locale string below
    }
  }

  return value.toLocaleString();
};

export const ChartContainer = ({ 
  title, 
  subtitle, 
  children, 
  height = 300,
  isLoading = false
}) => (
  <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      {subtitle && <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{subtitle}</p>}
    </div>
    <div className="relative" style={{ height }}>
      {children}
      {isLoading && (
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-slate-200/70 via-white/70 to-slate-300/70 dark:from-slate-700/70 dark:via-slate-900/80 dark:to-slate-800/70 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-end gap-2">
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className="h-10 w-2 rounded-full bg-gradient-to-t from-blue-500 via-sky-400 to-cyan-300 animate-bounce"
                  style={{ animationDelay: `${bar * 0.12}s`, animationDuration: '1s' }}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 tracking-wide uppercase">
              Refreshing insights…
            </span>
          </div>
        </div>
      )}
    </div>
  </div>
);

export const ProgressRing = ({ 
  value, 
  max, 
  label, 
  color, 
  size = 120 
}) => {
  const percentage = Math.max(0, Math.min((value / max) * 100, 100));
  const data = [{ name: label, value: percentage, fill: color }];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            data={data}
            innerRadius="70%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
            >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar
              background={{ fill: '#E5E7EB' }}
              dataKey="value"
              cornerRadius={999}
              clockWise
              fill={color}
              animationDuration={800}
              animationBegin={100}
            />
            <Tooltip
              content={({ active, payload }) =>
                active && payload && payload.length ? (
                  <div className="bg-white dark:bg-slate-900 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded shadow dark:shadow-lg/10 transition-colors duration-200">
                    <p className="text-sm font-medium text-slate-700">
                      {payload[0].value.toFixed(1)}%
                    </p>
                  </div>
                ) : null
              }
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm font-semibold text-slate-700">
            {percentage.toFixed(1)}%
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-slate-700 mt-2 text-center">{label}</p>
      <p className="text-xs text-slate-500">
        {value.toLocaleString()} / {max.toLocaleString()}
      </p>
    </div>
  );
};

export const StatusIndicator = ({ 
  status, 
  count, 
  total, 
  color 
}) => {
  const percentage = (count / total) * 100;
  
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
      <div className="flex items-center gap-3">
        <div 
          className="w-4 h-4 rounded-full" 
          style={{ backgroundColor: color }}
        />
        <span className="font-medium text-slate-700">{status}</span>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-slate-900">{count}</p>
        <p className="text-xs text-slate-500">{percentage.toFixed(1)}%</p>
      </div>
    </div>
  );
};

export const TrendCard = ({ 
  title, 
  value, 
  trend, 
  data, 
  color 
}) => (
  <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm dark:shadow-lg/20 border border-slate-200 dark:border-slate-800 p-6 transition-colors duration-300">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-sm font-medium text-slate-600">{title}</h3>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        <p className={`text-sm font-medium mt-1 ${
          trend >= 0 ? 'text-emerald-600' : 'text-red-600'
        }`}>
          {trend >= 0 ? '+' : ''}{trend}% vs last period
        </p>
      </div>
    </div>
    <div className="h-16">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            fill={color} 
            fillOpacity={0.2}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// Custom tooltip component
export const CustomTooltip = ({ active, payload = [], label }) => {
  if (!active || !payload.length) {
    return null;
  }

  const primaryPayload = payload[0]?.payload ?? {};
  const headlineFlagEmoji = primaryPayload.flagEmoji;
  const headlineFlagUrl = primaryPayload.flagUrl;
  const hasSalesValue = Number.isFinite(primaryPayload.sales);
  const hasContribution =
    typeof primaryPayload.share === 'number' &&
    Number.isFinite(primaryPayload.share);
  const hasCumPercentage =
    typeof primaryPayload.percentage === 'number' &&
    Number.isFinite(primaryPayload.percentage);
  const isRegionalDistribution = hasSalesValue && hasContribution;
  const prefersDarkMode = typeof document !== 'undefined'
    ? document.documentElement.classList.contains('dark')
    : false;

  return (
    <div className="bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg dark:shadow-xl/20 transition-colors duration-200">
      <div className="flex items-center gap-2">
        {headlineFlagUrl ? (
          <img
            src={headlineFlagUrl}
            alt={`${label} flag`}
            className="h-4 w-6 rounded border border-slate-200 dark:border-slate-600 object-cover"
            loading="lazy"
          />
        ) : headlineFlagEmoji ? (
          <span className="text-lg" aria-hidden="true">
            {headlineFlagEmoji}
          </span>
        ) : null}
        <p className="font-medium text-red-700 dark:text-red-400">{label}</p>
      </div>
      {isRegionalDistribution ? (
        <div className="mt-2 space-y-1">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            Sales Value:{' '}
            <span className="text-blue-700 dark:text-blue-300">
              {formatTooltipNumber(primaryPayload.sales)}
            </span>
          </p>
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            Contribution:{' '}
            <span className="text-emerald-700 dark:text-emerald-300">
              {primaryPayload.share.toFixed(2)}%
            </span>
          </p>
        </div>
      ) : hasCumPercentage ? (
        <div className="mt-2 space-y-1">
          {payload
            .filter((entry) => entry.dataKey === 'amount' || entry.dataKey === 'percentage')
            .sort((a, b) => {
              const aIsPercentage = a.dataKey === 'percentage' ? 1 : 0;
              const bIsPercentage = b.dataKey === 'percentage' ? 1 : 0;
              return aIsPercentage - bIsPercentage;
            })
            .map((entry, index) => {
              const isPercentageKey = entry.dataKey === 'percentage';
              const rawValue = entry.value;
              const formattedValue =
                typeof rawValue === 'number'
                  ? isPercentageKey
                    ? `${rawValue.toFixed(2)}%`
                    : formatTooltipNumber(rawValue)
                  : rawValue;

              if (isPercentageKey) {
                return (
                  <p
                    key={index}
                    className="text-sm font-semibold text-emerald-600 dark:text-emerald-400"
                  >
                    Cumulative:{' '}
                    <span className="text-emerald-700 dark:text-emerald-300">{formattedValue}</span>
                  </p>
                );
              }

              return (
                <p
                  key={index}
                  className="text-sm font-semibold text-blue-600 dark:text-blue-400"
                >
                  Sales Value:{' '}
                  <span className="text-blue-700 dark:text-blue-300">{formattedValue}</span>
                </p>
              );
            })}
        </div>
      ) : (
        payload.map((entry, index) => {
          const rawValue = entry.value;
          let formattedValue = rawValue;

          if (typeof rawValue === 'number') {
            const key = entry.dataKey?.toString().toLowerCase() ?? '';
            const name = entry.name?.toString().toLowerCase() ?? '';
            if (key.includes('percentage') || name.includes('percentage')) {
              formattedValue = `${rawValue.toFixed(2)}%`;
            } else {
              formattedValue = formatTooltipNumber(rawValue);
            }
          }

          const textColor = entry.color ?? (prefersDarkMode ? '#E2E8F0' : '#1F2937');

          return (
            <div
              key={index}
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: textColor }}
            >
              {entry.color ? (
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
              ) : null}
              <span>{entry.name}:</span>
              <span className="font-semibold">{formattedValue}</span>
            </div>
          );
        })
      )}
    </div>
  );
};
