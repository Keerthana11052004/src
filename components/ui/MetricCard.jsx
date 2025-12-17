import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const colorClasses = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:border-blue-500/40',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-500/40',
  purple: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/15 dark:text-purple-200 dark:border-purple-500/40',
  orange: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/15 dark:text-orange-200 dark:border-orange-500/40',
  red: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/15 dark:text-red-200 dark:border-red-500/40'
};

const cardHighlightClasses = {
  default: 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700',
  blue: 'bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-blue-500/20 dark:via-slate-900 dark:to-blue-400/10 border-blue-200 dark:border-blue-400/40',
  emerald: 'bg-gradient-to-br from-emerald-50 via-white to-emerald-100 dark:from-emerald-500/20 dark:via-slate-900 dark:to-emerald-400/10 border-emerald-200 dark:border-emerald-400/40',
  purple: 'bg-gradient-to-br from-purple-50 via-white to-purple-100 dark:from-purple-500/20 dark:via-slate-900 dark:to-purple-400/10 border-purple-200 dark:border-purple-400/40',
  orange: 'bg-gradient-to-br from-orange-50 via-white to-orange-100 dark:from-orange-500/20 dark:via-slate-900 dark:to-orange-400/10 border-orange-200 dark:border-orange-400/40',
  red: 'bg-gradient-to-br from-red-50 via-white to-red-100 dark:from-red-500/20 dark:via-slate-900 dark:to-red-400/10 border-red-200 dark:border-red-400/40'
};

export const MetricCard = ({
  title,
  value,
  change,
  subtitle,
  color = 'blue',
  icon,
  highlight = false
}) => {
  const getTrendIcon = () => {
    if (!change) return <Minus className="w-4 h-4 text-slate-400 dark:text-slate-500" />;
    return change.isPositive 
      ? <TrendingUp className="w-4 h-4 text-emerald-600" />
      : <TrendingDown className="w-4 h-4 text-red-600" />;
  };

  const getTrendColor = () => {
    if (!change) return 'text-slate-500 dark:text-slate-400';
    return change.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400';
  };

  const cardBaseClasses =
    'rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow duration-200 transition-colors min-h-[120px]';
  const cardColorClass = highlight
    ? cardHighlightClasses[color] ?? cardHighlightClasses.default
    : cardHighlightClasses.default;

  return (
    <div className={`${cardBaseClasses} ${cardColorClass}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {icon && (
              <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
                {icon}
              </div>
            )}
            <h3 className="text-sm font-medium text-slate-600 dark:text-slate-300">{title}</h3>
          </div>
          
          <div className="mb-2">
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{value}</p>
            {subtitle && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
            )}
          </div>

          {change && (
            <div className="flex items-center gap-1">
              {getTrendIcon()}
              <span className={`text-sm font-medium ${getTrendColor()}`}>
                {change.isPositive ? '+' : ''}{change.value}%
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">vs {change.period}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
