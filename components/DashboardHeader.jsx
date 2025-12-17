import React from 'react';
import { RefreshCw, LogOut } from 'lucide-react';
import logo from '../assets/violin-logo.svg';
import { NestedFilterMenu } from './ui/NestedFilterMenu';
import { useFilterContext } from '../context/FilterContext';

const formatDate = (dateString) => {
  if (!dateString) return '...';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const DashboardHeader = ({
  activeSection,
  onLogout,
  onRefresh,
  isRefreshing = false,
  lastUpdated,
  onSectionChange,
  onNavigate,
}) => {
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const { dateRange } = useFilterContext();

  React.useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  const handleRefresh = React.useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      if (typeof onRefresh === 'function') onRefresh();
    }, 100);
  }, [onRefresh]);

  const handleNavigate = React.useCallback(
    (sectionId) => {
      if (typeof onNavigate === 'function') {
        onNavigate();
      }
      if (typeof onSectionChange === 'function') {
        onSectionChange(sectionId);
      }
    },
    [onNavigate, onSectionChange]
  );

  const lastUpdatedLabel = lastUpdated ? lastUpdated.toLocaleTimeString() : '--';
  const sectionTitle = sectionTitles[activeSection] ?? 'Dashboard';
  const dateRangeLabel = `${formatDate(dateRange.from)} - ${formatDate(dateRange.to)}`;
  const descriptiveDateRange = `${dateRange.label || 'Custom Range'} (${dateRangeLabel})`;

  return (
    <div className={`sticky top-0 z-50 bg-white border-b border-slate-200 transition-opacity duration-300 ${isRefreshing ? 'opacity-40 pointer-events-none' : ''}`}>
      <div
        className="absolute bottom-0 left-0 h-1 bg-blue-600 transition-all duration-300 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
      <header className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Violin Technologies logo" className="h-12 w-auto select-none" />
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{sectionTitle}</h1>
              <p className="text-sm text-slate-500 mt-1">
                Showing Data for: <span className="font-semibold text-blue-600">{descriptiveDateRange}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NestedFilterMenu />
            <div className="flex flex-col items-end">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors duration-200 shadow-sm"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
              </button>
              <p className="text-xs text-slate-400 mt-1">Last updated: {lastUpdatedLabel}</p>
            </div>
            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <button
                onClick={onLogout}
                className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="border-b border-slate-200">
        <nav className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-6 py-4" aria-label="Section navigation">
          {Object.entries(sectionTitles).map(([sectionId, sectionLabel]) => {
            const isActive = activeSection === sectionId;
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                onClick={() => handleNavigate(sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md'
                }`}
              >
                {sectionLabel}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

const sectionTitles = {
  dashboard: 'Executive Dashboard',
  sales: 'Sales Reports',
  production: 'Production Reports',
  inventory: 'Inventory & Material Flow',
  purchasing: 'Purchasing Dashboard',
  financial: 'Financial Analysis',
};