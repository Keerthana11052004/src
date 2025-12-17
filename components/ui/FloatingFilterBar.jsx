import React from 'react';
import { Filter } from 'lucide-react';
import { FilterBar } from './FilterBar';
import { useFilterContext } from '../../context/FilterContext';

export const FloatingFilterBar = ({
  units = [],
  dateRange,
  customFilters = [],
  onFilterChange,
  isVisible = false,
  onToggle,
  variant = 'floating' // 'floating' or 'header'
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const { selectedUnits, dateRange: contextDateRange } = useFilterContext();
  
  const hasActiveFilters = React.useMemo(() => {
    const hasUnitFilters = selectedUnits && selectedUnits.length > 0 && selectedUnits.length < units.length;
    const hasDateFilters = contextDateRange && (
      contextDateRange.from !== dateRange?.from || 
      contextDateRange.to !== dateRange?.to
    );
    return hasUnitFilters || hasDateFilters;
  }, [selectedUnits, units.length, contextDateRange, dateRange]);

  const timeoutRef = React.useRef(null);

  const handleMouseEnter = React.useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsExpanded(true);
    if (typeof onToggle === 'function') onToggle(true);
  }, [onToggle]);

  const handleMouseLeave = React.useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setIsExpanded(false);
      if (typeof onToggle === 'function') onToggle(false);
    }, 500);
  }, [onToggle]);

  const handlePanelMouseEnter = React.useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const handlePanelMouseLeave = React.useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setIsExpanded(false);
      if (typeof onToggle === 'function') onToggle(false);
    }, 300);
  }, [onToggle]);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const buttonContent = (
    <button
      className={`group relative flex items-center gap-2 transition-all duration-300 ${
        variant === 'header' 
          ? `px-3 py-2 rounded-lg text-sm font-medium ${
              isExpanded
                ? 'bg-blue-600 text-white'
                : hasActiveFilters
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`
          : `px-4 py-3 rounded-full shadow-lg transform hover:scale-105 ${
              isExpanded
                ? 'bg-blue-600 text-white shadow-blue-600/25'
                : hasActiveFilters
                ? 'bg-emerald-600 text-white shadow-emerald-600/25'
                : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-200'
            }`
      }`}
      aria-label="Filter options"
    >
      <Filter className="w-4 h-4" />
      <span className={variant === 'header' ? 'text-sm' : 'hidden sm:inline text-sm font-medium'}>
        {isExpanded ? 'Hide Filters' : 'Show Filters'}
      </span>
      {hasActiveFilters && !isExpanded && (
        <div className={`absolute -top-1 -right-1 w-2 h-2 ${variant === 'header' ? 'w-2 h-2' : 'w-3 h-3'} bg-emerald-500 rounded-full animate-pulse`} />
      )}
    </button>
  );

  return (
    <>
      <div 
        className={variant === 'header' ? 'relative' : 'fixed bottom-6 right-6 z-50'}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {buttonContent}
      </div>

      <div
        id="floating-filter-container"
        className={`${
          variant === 'header' 
            ? 'absolute top-full left-0 mt-2 w-auto z-[60]' // Increased z-index
            : 'fixed inset-x-4 bottom-20 z-40'
        } transition-all duration-300 ease-in-out ${
          isExpanded
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
        onMouseEnter={handlePanelMouseEnter}
        onMouseLeave={handlePanelMouseLeave}
      >
        <div className={variant === 'header' ? 'w-full' : 'mx-auto max-w-4xl'}>
          <div className="bg-white rounded-lg shadow-xl border border-slate-200">
            <FilterBar
              units={units}
              dateRange={dateRange}
              customFilters={customFilters}
              onFilterChange={onFilterChange}
            />
          </div>
        </div>
      </div>
    </>
  );
};
