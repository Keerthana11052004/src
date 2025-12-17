import React from 'react';
import { Filter, ChevronRight } from 'lucide-react';
import { useFilterContext } from '../../context/FilterContext';
import { usePlantUnits } from '../../hooks/usePlantUnits';

// Re-usable component for a single menu item with a sub-menu
const SubMenuItem = ({ label, children }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const timeoutRef = React.useRef(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };
  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 200);
  };

  return (
    <div className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <div className="flex items-center justify-between px-4 py-2 hover:bg-slate-100 cursor-pointer">
        <span className="text-sm text-slate-700">{label}</span>
        <ChevronRight className="w-4 h-4 text-slate-400" />
      </div>
      {isOpen && (
        <div className="absolute left-full top-0 mt-0 w-64 bg-white border border-slate-200 rounded-lg shadow-lg z-10">
          <div className="py-1">{children}</div>
        </div>
      )}
    </div>
  );
};

// --- Date Range Logic ---
const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const addDays = (date, amount) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

const startOfWeek = (date) => {
  const result = new Date(date);
  const day = result.getDay();
  const diff = (day === 0 ? 6 : day - 1);
  result.setDate(result.getDate() - diff);
  result.setHours(0, 0, 0, 0);
  return result;
};

const DATE_PRESETS = [
  { id: 'today', label: 'Today' },
  { id: 'yesterday', label: 'Yesterday' },
  { id: 'this_week', label: 'This Week' },
  { id: 'last_week', label: 'Last Week' },
  { id: 'mtd', label: 'Month to Date' },
  { id: 'last_month', label: 'Last Month' },
  { id: 'qtd', label: 'Quarter to Date' },
  { id: 'last_quarter', label: 'Last Quarter' },
  { id: 'ytd', label: 'Year to Date' },
  { id: 'current_fy', label: 'Current Fiscal Year' },
  { id: 'last_fy', label: 'Last Fiscal Year' },
  { id: 'last_year', label: 'Last Year' },
  { id: 'custom', label: 'Custom' },
];

const getRangeForPreset = (presetId) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const quarterStart = (date) => {
    const month = date.getMonth();
    const startMonth = Math.floor(month / 3) * 3;
    return new Date(date.getFullYear(), startMonth, 1);
  };

  const getFiscalYear = (date) => {
    const month = date.getMonth();
    const year = date.getFullYear();
    return month >= 3 ? year : year - 1;
  };

  switch (presetId) {
    case 'today': return { from: formatDate(today), to: formatDate(today), label: 'Today' };
    case 'yesterday': {
      const day = addDays(today, -1);
      return { from: formatDate(day), to: formatDate(day), label: 'Yesterday' };
    }
    case 'this_week': return { from: formatDate(startOfWeek(today)), to: formatDate(today), label: 'This Week' };
    case 'last_week': {
      const start = startOfWeek(addDays(today, -7));
      return { from: formatDate(start), to: formatDate(addDays(start, 6)), label: 'Last Week' };
    }
    case 'mtd': return { from: formatDate(new Date(today.getFullYear(), today.getMonth(), 1)), to: formatDate(today), label: 'Month to Date' };
    case 'last_month': {
        const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const end = new Date(today.getFullYear(), today.getMonth(), 0);
        return { from: formatDate(start), to: formatDate(end), label: 'Last Month' };
    }
    case 'qtd': return { from: formatDate(quarterStart(today)), to: formatDate(today), label: 'Quarter to Date' };
    case 'last_quarter': {
        const qStart = quarterStart(today);
        const start = new Date(qStart.getFullYear(), qStart.getMonth() - 3, 1);
        const end = addDays(new Date(qStart.getFullYear(), qStart.getMonth(), 1), -1);
        return { from: formatDate(start), to: formatDate(end), label: 'Last Quarter' };
    }
    case 'ytd': return { from: formatDate(new Date(today.getFullYear(), 0, 1)), to: formatDate(today), label: 'Year to Date' };
    case 'current_fy': {
        const year = getFiscalYear(today);
        return { from: formatDate(new Date(year, 3, 1)), to: formatDate(new Date(year + 1, 2, 31)), label: `FY ${year}-${(year+1).toString().slice(2)}` };
    }
    case 'last_fy': {
        const year = getFiscalYear(today) - 1;
        return { from: formatDate(new Date(year, 3, 1)), to: formatDate(new Date(year + 1, 2, 31)), label: `FY ${year}-${(year+1).toString().slice(2)}` };
    }
    case 'last_year': {
        const start = new Date(today.getFullYear() - 1, 0, 1);
        const end = new Date(today.getFullYear() - 1, 11, 31);
        return { from: formatDate(start), to: formatDate(end), label: 'Last Year' };
    }
    default: return getRangeForPreset('mtd');
  }
};

export const NestedFilterMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuTimeoutRef = React.useRef(null);
  const { selectedUnits, setSelectedUnits, dateRange, setDateRange } = useFilterContext();
  const { units } = usePlantUnits();
  const [isCustomDate, setIsCustomDate] = React.useState(false);

  const handleMenuEnter = () => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current);
    setIsMenuOpen(true);
  };
  const handleMenuLeave = () => {
    menuTimeoutRef.current = setTimeout(() => setIsMenuOpen(false), 300);
  };

  const toggleUnitSelection = (unitId) => {
    setSelectedUnits(prev => 
      prev.includes(unitId) ? prev.filter(id => id !== unitId) : [...prev, unitId]
    );
  };
  
  const handleSelectAllUnits = () => {
    const allUnitIds = units.map(unit => unit.id);
    setSelectedUnits(allUnitIds);
  };

  const handleClearAllUnits = () => {
    setSelectedUnits([]);
  };

  const handleDatePresetSelect = (presetId) => {
    if (presetId === 'custom') {
      setIsCustomDate(true);
    } else {
      setIsCustomDate(false);
      const range = getRangeForPreset(presetId);
      setDateRange(range);
    }
  };

  const handleCustomDateChange = (key) => (event) => {
    const newDate = event.target.value;
    setDateRange(prev => {
        const newRange = { ...prev, [key]: newDate, label: 'Custom' };
        if (newRange.from && newRange.to && newRange.from > newRange.to) {
            return prev;
        }
        return newRange;
    });
  };

  React.useEffect(() => {
    if (dateRange.label === 'Custom') {
      setIsCustomDate(true);
    } else {
      setIsCustomDate(false);
    }
  }, [dateRange.label]);

  const hasActiveFilters = React.useMemo(() => {
    const defaultDateRange = getRangeForPreset('mtd');
    const isDateDefault = dateRange.from === defaultDateRange.from && dateRange.to === defaultDateRange.to;
    const hasUnitFilters = units.length > 0 && selectedUnits.length < units.length;
    return hasUnitFilters || !isDateDefault;
  }, [selectedUnits, dateRange, units]);

  const buttonClasses = React.useMemo(() => {
    const base = "flex items-center gap-2 px-3 py-2 rounded-lg text-white text-sm font-medium shadow-sm transition-colors duration-200";
    if (isMenuOpen) {
      return `${base} bg-slate-700`;
    }
    if (hasActiveFilters) {
      return `${base} bg-emerald-600 hover:bg-emerald-700`;
    }
    return `${base} bg-blue-600 hover:bg-blue-700`;
  }, [isMenuOpen, hasActiveFilters]);

  return (
    <div className="relative" onMouseEnter={handleMenuEnter} onMouseLeave={handleMenuLeave}>
      <button className={buttonClasses}>
        <Filter className="w-4 h-4" />
        <span>Filter</span>
      </button>

      {isMenuOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-slate-200 rounded-lg shadow-lg z-50">
          <div className="py-1">
            <SubMenuItem label="Choose Plants">
                <div className="max-h-60 overflow-y-auto py-1">
                  {units.map(unit => (
                    <label key={unit.id} className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        checked={selectedUnits.includes(unit.id)}
                        onChange={() => toggleUnitSelection(unit.id)}
                      />
                      <span className="text-sm text-slate-700">{unit.label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 bg-slate-50">
                  <button
                    type="button"
                    onClick={handleSelectAllUnits}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    Select All
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAllUnits}
                    className="text-xs font-medium text-slate-500 hover:text-slate-600"
                  >
                    Clear All
                  </button>
                </div>
            </SubMenuItem>
            <SubMenuItem label="Select Date Range">
              <div className="max-h-60 overflow-y-auto py-1">
                {DATE_PRESETS.map(preset => {
                  const isActive = dateRange.label === preset.label;
                  return (
                    <button 
                      key={preset.id} 
                      className={`w-full text-left px-4 py-2 text-sm rounded-md ${
                        isActive
                          ? 'bg-blue-500 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                      onClick={() => handleDatePresetSelect(preset.id)}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>
              {isCustomDate && (
                <div className="border-t border-slate-200 p-2 space-y-2">
                    <label className="text-xs text-slate-500 block">From</label>
                    <input 
                        type="date" 
                        className="w-full border border-slate-300 rounded px-2 py-1 text-sm"
                        value={dateRange.from}
                        onChange={handleCustomDateChange('from')}
                    />
                    <label className="text-xs text-slate-500 block">To</label>
                    <input 
                        type="date" 
                        className="w-full border border-slate-300 rounded px-2 py-1 text-sm"
                        value={dateRange.to}
                        onChange={handleCustomDateChange('to')}
                    />
                </div>
              )}
            </SubMenuItem>
          </div>
        </div>
      )}
    </div>
  );
};
