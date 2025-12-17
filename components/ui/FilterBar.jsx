import React from 'react';
import { Filter, Building, ChevronDown } from 'lucide-react';
import { useFilterContext } from '../../context/FilterContext';

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const addDays = (date, amount) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

const startOfWeek = (date) => {
  const result = new Date(date);
  const day = result.getDay(); // 0 (Sun) - 6 (Sat)
  const diff = (day === 0 ? 6 : day - 1); // Monday as start of week
  result.setDate(result.getDate() - diff);
  result.setHours(0, 0, 0, 0);
  return result;
};

const PRESETS = [
  { id: 'today', label: 'Today' },
  { id: 'yesterday', label: 'Yesterday' },
  { id: 'this_week', label: 'This Week' },
  { id: 'last_week', label: 'Last Week' },
  { id: 'mtd', label: 'Month to Date' },
  { id: 'last_month', label: 'Last Month' },
  { id: 'qtd', label: 'Quarter to Date' },
  { id: 'last_quarter', label: 'Last Quarter' },
  { id: 'ytd', label: 'Year to Date' },
  { id: 'last_year', label: 'Last Year' },
  { id: 'current_fy', label: 'Current Fiscal Year' },
  { id: 'last_fy', label: 'Last Fiscal Year' },
  { id: 'custom', label: 'Custom' }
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
    // Fiscal year starts in April (month 3)
    return month >= 3 ? year : year - 1;
  };

  switch (presetId) {
    case 'today': {
      const formatted = formatDate(today);
      return { from: formatted, to: formatted, label: 'Today' };
    }
    case 'yesterday': {
      const day = addDays(today, -1);
      const formatted = formatDate(day);
      return { from: formatted, to: formatted, label: 'Yesterday' };
    }
    case 'this_week': {
      const start = startOfWeek(today);
      return { from: formatDate(start), to: formatDate(today), label: 'This Week' };
    }
    case 'last_week': {
      const start = startOfWeek(addDays(today, -7));
      const end = addDays(start, 6);
      return { from: formatDate(start), to: formatDate(end), label: 'Last Week' };
    }
    case 'mtd': {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: formatDate(start), to: formatDate(today), label: 'Month to Date' };
    }
    case 'last_month': {
      const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const end = new Date(today.getFullYear(), today.getMonth(), 0);
      return { from: formatDate(start), to: formatDate(end), label: 'Last Month' };
    }
    case 'qtd': {
      const start = quarterStart(today);
      return { from: formatDate(start), to: formatDate(today), label: 'Quarter to Date' };
    }
    case 'last_quarter': {
      const currentQuarterStart = quarterStart(today);
      const start = new Date(currentQuarterStart.getFullYear(), currentQuarterStart.getMonth() - 3, 1);
      const end = addDays(new Date(currentQuarterStart.getFullYear(), currentQuarterStart.getMonth(), 1), -1);
      return { from: formatDate(start), to: formatDate(end), label: 'Last Quarter' };
    }
    case 'ytd': {
      const start = new Date(today.getFullYear(), 0, 1);
      return { from: formatDate(start), to: formatDate(today), label: 'Year to Date' };
    }
    case 'current_fy': {
      const fiscalYearStart = getFiscalYear(today);
      const start = new Date(fiscalYearStart, 3, 1);
      const end = new Date(fiscalYearStart + 1, 2, 31);
      return { from: formatDate(start), to: formatDate(end), label: `FY ${fiscalYearStart}-${(fiscalYearStart + 1).toString().slice(-2)}` };
    }
    case 'last_fy': {
      const fiscalYearStart = getFiscalYear(today) - 1;
      const start = new Date(fiscalYearStart, 3, 1);
      const end = new Date(fiscalYearStart + 1, 2, 31);
      return { from: formatDate(start), to: formatDate(end), label: `FY ${fiscalYearStart}-${(fiscalYearStart + 1).toString().slice(-2)}` };
    }
    case 'last_year': {
      const start = new Date(today.getFullYear() - 1, 0, 1);
      const end = new Date(today.getFullYear() - 1, 11, 31);
      return { from: formatDate(start), to: formatDate(end), label: 'Last Year' };
    }
    default:
      const defaultRange = getRangeForPreset('mtd');
      return { ...defaultRange };
  }
};

export const FilterBar = ({
  units = [],
  dateRange,
  customFilters = [],
  onFilterChange
}) => {
  const {
    selectedUnits,
    setSelectedUnits,
    dateRange: globalDateRange,
    setDateRange,
    customFilters: customFilterValues,
    updateCustomFilter,
    areUnitsInitialized,
    setUnitsInitialized,
    isDateRangeInitialized,
    setDateRangeInitialized
  } = useFilterContext();

  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = React.useState(false);
  const unitDropdownRef = React.useRef(null);
  const resolvedSelectedUnits = Array.isArray(selectedUnits) ? selectedUnits : [];
  const [activePreset, setActivePreset] = React.useState(null);
  const [customRange, setCustomRange] = React.useState({
    from: globalDateRange.from || '',
    to: globalDateRange.to || ''
  });

  const emitChange = React.useCallback(
    (overrides = {}) => {
      if (!onFilterChange) return;

      onFilterChange({
        units: overrides.units ?? resolvedSelectedUnits,
        dateRange: overrides.dateRange ?? globalDateRange,
        customFilters: overrides.customFilters ?? customFilterValues
      });
    },
    [onFilterChange, resolvedSelectedUnits, globalDateRange, customFilterValues]
  );

  React.useEffect(() => {
    const availableUnitIds = units.map(unit => unit.id);
    const currentSelection = resolvedSelectedUnits;
    const filteredSelection = currentSelection.filter(id => availableUnitIds.includes(id));
    let nextSelection = filteredSelection;

    if (!areUnitsInitialized && availableUnitIds.length > 0) {
      nextSelection = availableUnitIds;
    }

    const hasSelectionChanged =
      nextSelection.length !== currentSelection.length ||
      nextSelection.some(id => !currentSelection.includes(id));

    if (hasSelectionChanged) {
      setSelectedUnits(nextSelection);
      emitChange({ units: nextSelection });
    }

    if (!areUnitsInitialized && availableUnitIds.length > 0) {
      setUnitsInitialized(true);
    }
  }, [
    units,
    selectedUnits,
    areUnitsInitialized,
    setSelectedUnits,
    setUnitsInitialized,
    emitChange
  ]);

  React.useEffect(() => {
    if (!isDateRangeInitialized) {
      setDateRangeInitialized(true);
      if (dateRange) {
        setDateRange(dateRange);
        emitChange({ dateRange });
      }
    }
  }, [dateRange, isDateRangeInitialized, setDateRangeInitialized, setDateRange, emitChange]);

  const selectedPresetId = React.useMemo(() => {
    if (!globalDateRange.from || !globalDateRange.to) {
      return null;
    }
    return (
      PRESETS.find((preset) => {
        if (preset.id === 'custom') return false;
        const range = getRangeForPreset(preset.id);
        return range.from === globalDateRange.from && range.to === globalDateRange.to;
      })?.id ?? 'custom'
    );
  }, [globalDateRange]);

  React.useEffect(() => {
    if (activePreset !== 'custom') {
      if (selectedPresetId) {
        setActivePreset(selectedPresetId);
      }
      setCustomRange({
        from: globalDateRange.from || '',
        to: globalDateRange.to || ''
      });
    }
  }, [selectedPresetId, globalDateRange, activePreset]);

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (unitDropdownRef.current && !unitDropdownRef.current.contains(event.target)) {
        setIsUnitDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updateUnitsSelection = (nextUnits) => {
    setUnitsInitialized(true);
    setSelectedUnits(nextUnits);
    emitChange({ units: nextUnits });
  };

  const toggleUnitSelection = (unitId) => {
    setUnitsInitialized(true);
    setSelectedUnits(prevSelected => {
      const isSelected = prevSelected.includes(unitId);
      const nextSelection = isSelected
        ? prevSelected.filter(id => id !== unitId)
        : [...prevSelected, unitId];

      emitChange({ units: nextSelection });

      return nextSelection;
    });
  };

  const handleSelectAllUnits = () => {
    const allUnitIds = units.map(unit => unit.id);
    updateUnitsSelection(allUnitIds);
  };

  const handleClearUnits = () => {
    updateUnitsSelection([]);
  };

  const handlePresetSelect = (presetId) => {
    if (presetId === 'custom') {
      setActivePreset('custom');
      setCustomRange(prev => ({
        from: globalDateRange.from || prev.from || formatDate(new Date()),
        to: globalDateRange.to || prev.to || formatDate(new Date())
      }));
      return;
    }
    const nextRange = getRangeForPreset(presetId);
    setActivePreset(presetId);
    setDateRangeInitialized(true);
    setDateRange(nextRange);
    emitChange({ dateRange: nextRange });
  };

  const handleCustomDateChange = (key) => (event) => {
    const value = event.target.value;
    setActivePreset('custom');
    setCustomRange(prev => {
      const updated = { ...prev, [key]: value };
      if (updated.from && updated.to) {
        setDateRangeInitialized(true);
        setDateRange({ ...updated, label: 'Custom' });
        emitChange({ dateRange: { ...updated, label: 'Custom' } });
      }
      return updated;
    });
  };

  const unitSelectionLabel = (() => {
    if (units.length === 0) return 'No plants available';
    const selectedCount = resolvedSelectedUnits.length;
    if (selectedCount === 0) return 'Select plants';
    if (selectedCount === units.length) return `All Plants (${units.length})`;
    return `${selectedCount} selected`;
  })();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-4 mb-6 transition-colors duration-300">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filters</span>
          </div>

          <div className="relative" ref={unitDropdownRef}>
            <button
              type="button"
              onClick={() => setIsUnitDropdownOpen(prev => !prev)}
              className="flex items-center gap-2 border border-slate-300 dark:border-slate-600 rounded px-3 py-1.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800/60 min-w-[12rem] transition-colors duration-200"
            >
              <Building className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span className="truncate">{unitSelectionLabel}</span>
              <ChevronDown className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform ${isUnitDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isUnitDropdownOpen && (
              <div className="absolute z-20 mt-2 w-64 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg dark:shadow-xl/20">
                <div className="max-h-60 overflow-y-auto py-2">
                  {units.map(unit => {
                    const isChecked = resolvedSelectedUnits.includes(unit.id);
                    return (
                      <label
                        key={unit.id}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors duration-150"
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 dark:bg-slate-800"
                          checked={isChecked}
                          onChange={() => toggleUnitSelection(unit.id)}
                        />
                        <span className="flex-1">{unit.label}</span>
                      </label>
                    );
                  })}
                  {units.length === 0 && (
                    <div className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">No plants available</div>
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-3 py-2 bg-slate-50 dark:bg-slate-800/60">
                  <button
                    type="button"
                    onClick={handleSelectAllUnits}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Select all
                  </button>
                  <button
                    type="button"
                    onClick={handleClearUnits}
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {PRESETS.map((preset) => {
              const isActive = preset.id === (activePreset ?? selectedPresetId);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetSelect(preset.id)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors duration-150 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {activePreset === 'custom' && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">Custom range:</span>
              <input
                type="date"
                className="border border-slate-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={customRange.from || ''}
                onChange={handleCustomDateChange('from')}
              />
              <span className="text-slate-400">to</span>
              <input
                type="date"
                className="border border-slate-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={customRange.to || ''}
                onChange={handleCustomDateChange('to')}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
