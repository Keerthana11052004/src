import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const formatCurrency = (value) => {
  if (!Number.isFinite(value)) return '₹0';
  const absValue = Math.abs(value);
  if (absValue >= 1e7) {
    return `₹${(value / 1e7).toFixed(2)} Cr`;
  }
  if (absValue >= 1e5) {
    return `₹${(value / 1e5).toFixed(2)} Lakh`;
  }
  return `₹${value.toLocaleString('en-IN')}`;
};

const SalesSplitGauge1 = ({ directSales, interUnitSales }) => {
  const totalSales = directSales + interUnitSales;
  const directSalesPercentage = totalSales > 0 ? (directSales / totalSales) * 100 : 0;

  const data = [
    {
      name: 'Direct Sales',
      value: directSalesPercentage,
      fill: '#2563EB',
    },
  ];

  return (
    <div className="relative h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="70%"
          outerRadius="85%"
          data={data}
          startAngle={90}
          endAngle={90 - 360}
          barSize={30}
          cy="50%"
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background
            dataKey="value"
            angleAxisId={0}
            cornerRadius={15}
            className="transition-all duration-500"
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-4xl font-bold text-slate-800 dark:text-slate-100">
          {`${directSalesPercentage.toFixed(1)}%`}
        </p>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Direct Sales</p>
      </div>
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-8 text-center">
        <div>
          <p className="text-xs text-slate-500">Direct</p>
          <p className="text-lg font-semibold text-blue-600">{formatCurrency(directSales)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Inter-Unit</p>
          <p className="text-lg font-semibold text-purple-600">{formatCurrency(interUnitSales)}</p>
        </div>
      </div>
    </div>
  );
};

export default SalesSplitGauge1;
