import React from 'react';

const FilterContext = React.createContext(null);

const format = (date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDefaultDateRange = () => {
  const toDate = new Date();
  const fromDate = new Date(toDate.getFullYear(), toDate.getMonth(), 1);
  return {
    from: format(fromDate),
    to: format(toDate),
    label: 'Month to Date',
  };
};

export const getFiscalYearRanges = () => {
  const today = new Date();
  const currentMonth = today.getMonth(); // 0-11
  const currentYear = today.getFullYear();

  // Fiscal year starts in April (month 3)
  const currentFiscalYearStartYear = currentMonth >= 3 ? currentYear : currentYear - 1;
  const lastFiscalYearStartYear = currentFiscalYearStartYear - 1;

  return {
    current: {
      from: format(new Date(currentFiscalYearStartYear, 3, 1)),
      to: format(new Date(currentFiscalYearStartYear + 1, 2, 31)),
      label: `FY ${currentFiscalYearStartYear}-${(currentFiscalYearStartYear + 1).toString().slice(-2)}`,
    },
    last: {
      from: format(new Date(lastFiscalYearStartYear, 3, 1)),
      to: format(new Date(lastFiscalYearStartYear + 1, 2, 31)),
      label: `FY ${lastFiscalYearStartYear}-${(lastFiscalYearStartYear + 1).toString().slice(-2)}`,
    },
  };
};

export const FilterProvider = ({ children }) => {
  const [selectedUnits, setSelectedUnits] = React.useState([]);
  const [dateRange, setDateRange] = React.useState(getDefaultDateRange());
  const [customFilters, setCustomFilters] = React.useState({});
  const [areUnitsInitialized, setUnitsInitialized] = React.useState(false);
  const [isDateRangeInitialized, setDateRangeInitialized] = React.useState(false);

  const updateCustomFilter = (id, value) => {
    setCustomFilters(prev => {
      if (value === 'all' || value === undefined || value === null) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: value };
    });
  };

  const resetFilters = () => {
    setSelectedUnits([]);
    setDateRange(getDefaultDateRange());
    setCustomFilters({});
    setUnitsInitialized(false);
    setDateRangeInitialized(false);
  };

  const value = {
    selectedUnits,
    setSelectedUnits,
    dateRange,
    setDateRange,
    customFilters,
    setCustomFilters,
    updateCustomFilter,
    resetFilters,
    areUnitsInitialized,
    setUnitsInitialized,
    isDateRangeInitialized,
    setDateRangeInitialized,
  };

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => {
  const context = React.useContext(FilterContext);
  if (!context) {
    throw new Error('useFilterContext must be used within a FilterProvider');
  }
  return context;
};
