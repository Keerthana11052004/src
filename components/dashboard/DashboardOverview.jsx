import React from 'react';
import { Factory, Boxes, ShoppingCart, PieChart, BarChart3, Users2, ArrowRightLeft } from 'lucide-react';
import { useSalesData } from '../../hooks/useSalesData';
import { MetricCard } from '../ui/MetricCard';

const formatCurrency = (value) => {
    if (!Number.isFinite(value)) return '₹ 0';
    const absValue = Math.abs(value);
    if (absValue >= 1e7) return `₹ ${(absValue / 1e7).toFixed(2)} Cr`;
    if (absValue >= 1e5) return `₹ ${(absValue / 1e5).toFixed(2)} Lakh`;
    return `₹ ${Math.round(absValue).toLocaleString('en-IN')}`;
};

const workspaceCards = [
  {
    id: 'financial',
    title: 'Financial Position',
    description: 'Profitability, margins & liquidity posture',
    icon: PieChart,
    accent: 'from-slate-100 via-slate-50 to-slate-200',
    glow: 'shadow-[0_18px_32px_-20px_rgba(15,23,42,0.25)]',
    iconColor: 'text-slate-700'
  },
  {
    id: 'inventory',
    title: 'Inventory Matrix',
    description: 'Stock coverage & fulfilment readiness',
    icon: Boxes,
    accent: 'from-amber-100 via-orange-50 to-yellow-100',
    glow: 'shadow-[0_18px_32px_-20px_rgba(245,158,11,0.22)]',
    iconColor: 'text-amber-600'
  },
  {
    id: 'production',
    title: 'Production Pulse',
    description: 'Capacity, throughput & quality insights',
    icon: Factory,
    accent: 'from-emerald-100 via-teal-50 to-cyan-100',
    glow: 'shadow-[0_18px_32px_-20px_rgba(16,185,129,0.25)]',
    iconColor: 'text-emerald-600'
  },
  {
    id: 'purchasing',
    title: 'Procurement Control',
    description: 'Spend optimisation & supplier velocity',
    icon: ShoppingCart,
    accent: 'from-rose-100 via-pink-50 to-fuchsia-100',
    glow: 'shadow-[0_18px_32px_-20px_rgba(236,72,153,0.22)]',
    iconColor: 'text-rose-600'
  }
];

export const DashboardOverview = ({ salesData }) => {
  const { directSalesSummary, interUnitSummary, totalSalesAmount } = useSalesData(salesData);

  const salesMetrics = [
    {
      title: 'Total Sales',
      value: formatCurrency(totalSalesAmount),
      subtitle: 'Direct & Inter-Unit',
      color: 'emerald',
      icon: <BarChart3 className="w-5 h-5" />
    },
    {
      title: 'Direct Sales',
      value: formatCurrency(directSalesSummary?.totalValue ?? 0),
      subtitle: `From ${directSalesSummary?.count ?? 0} transactions`,
      color: 'purple',
      icon: <Users2 className="w-5 h-5" />
    },
    {
      title: 'Inter-Unit Sales',
      value: formatCurrency(interUnitSummary?.totalValue ?? 0),
      subtitle: `From ${interUnitSummary?.count ?? 0} transactions`,
      color: 'blue',
      icon: <ArrowRightLeft className="w-5 h-5" />
    }
  ];

  return (
    <div className="space-y-6">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {salesMetrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
        </section>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {workspaceCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className={[
                'group relative grid gap-4 rounded-2xl p-5 text-left transition-all duration-300',
                'bg-gradient-to-br',
                card.accent,
                card.glow,
                'text-slate-800 shadow-lg shadow-slate-900/10',
                'border border-slate-200/70'
              ].join(' ')}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="rounded-xl bg-white/80 p-2 shadow-sm shadow-black/5">
                      <Icon className={`h-5 w-5 ${card.iconColor}`} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {card.title}
                    </span>
                  </div>
                  <div>
                    {card.value ? (
                      <p className="text-3xl font-bold text-slate-800">{card.value}</p>
                    ) : null}
                    <p className="mt-2 text-sm text-slate-600">{card.description}</p>
                  </div>
                </div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-slate-600 shadow-inner shadow-white/70 transition-transform duration-300 group-hover:scale-110">
                  <Icon className={`h-6 w-6 ${card.iconColor}`} aria-hidden="true" />
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};