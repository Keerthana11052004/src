import React from 'react';
import { useFilterContext, getDefaultDateRange } from '../context/FilterContext';
import { usePlantUnits } from './usePlantUnits';
import { filterByPlantAndDate } from '../utils/dataFilters';

export const useSalesData = (rptData) => {
  const [rawData, setRawData] = React.useState(() =>
    Array.isArray(rptData) ? [...rptData] : []
  );
  const { units } = usePlantUnits();
  const { selectedUnits, dateRange: contextDateRange } = useFilterContext();

  const fallbackDateRange = React.useMemo(() => getDefaultDateRange(), []);

  const filters = React.useMemo(() => {
    const resolvedUnits = (() => {
      if (Array.isArray(selectedUnits) && selectedUnits.length > 0) {
        return selectedUnits;
      }
      if (Array.isArray(units) && units.length > 0) {
        return units.map((unit) => unit.id);
      }
      return [];
    })();

    const resolvedDateRange =
      contextDateRange?.from && contextDateRange?.to
        ? contextDateRange
        : fallbackDateRange;

    return {
      units: resolvedUnits,
      dateRange: resolvedDateRange
    };
  }, [selectedUnits, units, contextDateRange, fallbackDateRange]);

  React.useEffect(() => {
    if (Array.isArray(rptData)) {
      setRawData([...rptData]);
    }
  }, [rptData]);

  const filteredData = React.useMemo(
    () =>
      filterByPlantAndDate(
        rawData,
        filters.units,
        filters.dateRange?.from,
        filters.dateRange?.to,
        'YY1_Plant_BDH',
        'BillingDocumentDate'
      ),
    [rawData, filters.units, filters.dateRange?.from, filters.dateRange?.to]
  );

  const interUnitSummary = React.useMemo(() => {
    if (!filteredData.length) {
      return { totalValue: 0, count: 0 };
    }

    let totalValue = 0;
    let count = 0;

    filteredData.forEach((entry) => {
      const billingType = (entry?.BillingDocumentType || '').toString().trim().toUpperCase();
      if (billingType !== 'JSTO') {
        return;
      }

      const amount = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(amount)) {
        return;
      }

      totalValue += amount;
      count += 1;
    });

    return { totalValue, count };
  }, [filteredData]);

  const directSalesSummary = React.useMemo(() => {
    if (!filteredData.length) {
      return { totalValue: 0, count: 0 };
    }

    let totalValue = 0;
    let count = 0;

    filteredData.forEach((entry) => {
      const billingType = (entry?.BillingDocumentType || '').toString().trim().toUpperCase();
      if (billingType === 'JSTO') {
        return;
      }

      const amount = Number(entry?.TotalINRSaleValue);
      if (!Number.isFinite(amount)) {
        return;
      }

      totalValue += amount;
      count += 1;
    });

    return { totalValue, count };
  }, [filteredData]);

  const totalSalesAmount = React.useMemo(
    () => interUnitSummary.totalValue + directSalesSummary.totalValue,
    [interUnitSummary, directSalesSummary]
  );

  return {
    filteredData,
    interUnitSummary,
    directSalesSummary,
    totalSalesAmount
  };
};
