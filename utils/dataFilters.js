export const filterByPlants = (
  records = [],
  selectedPlants = [],
  plantKey = 'YY1_Plant_BDH'
) => {
  if (!Array.isArray(records) || records.length === 0) {
    return [];
  }

  if (!Array.isArray(selectedPlants) || selectedPlants.length === 0) {
    return records;
  }

  const lookup = new Set(selectedPlants);
  return records.filter((record) => lookup.has(record?.[plantKey]));
};

export const filterByDateRange = (
  records = [],
  fromDate,
  toDate,
  dateKey = 'BillingDocumentDate'
) => {
  if (!Array.isArray(records) || records.length === 0) {
    return [];
  }

  const startDate = normalizeDateKey(fromDate);
  const endDate = normalizeDateKey(toDate);

  if (!startDate && !endDate) {
    return records;
  }

  return records.filter((record) => {
    const recordDateKey = normalizeDateKey(record?.[dateKey]);
    if (!recordDateKey) {
      return false;
    }

    if (startDate && recordDateKey < startDate) {
      return false;
    }

    if (endDate && recordDateKey > endDate) {
      return false;
    }

    return true;
  });
};

export const filterByPlantAndDate = (
  records = [],
  selectedPlants = [],
  fromDate,
  toDate,
  plantKey,
  dateKey
) => {
  const byPlant = filterByPlants(records, selectedPlants, plantKey);
  return filterByDateRange(byPlant, fromDate, toDate, dateKey);
};

const normalizeDateKey = (value) => {
  if (!value) {
    return null;
  }

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return formatDateKey(value);
  }

  if (typeof value === 'string') {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) {
      return `${match[1]}-${match[2]}-${match[3]}`;
    }
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return formatDateKey(parsed);
};

const formatDateKey = (date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};
