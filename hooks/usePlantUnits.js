import React from 'react';

let cachedUnits = null;
let loadPromise = null;

const loadPlantUnits = () => {
  if (!loadPromise) {
    loadPromise = fetch('/api/plants')
      .then((response) => response.json())
      .then((data) => {
        cachedUnits = Array.isArray(data) ? data : [];
        return cachedUnits;
      })
      .catch(() => {
        cachedUnits = [];
        return cachedUnits;
      });
  }

  return loadPromise;
};

export const usePlantUnits = () => {
  const [units, setUnits] = React.useState(cachedUnits);
  const [isLoading, setIsLoading] = React.useState(!cachedUnits);

  React.useEffect(() => {
    if (cachedUnits) {
      setUnits(cachedUnits);
      setIsLoading(false);
      return;
    }

    loadPlantUnits().then((data) => {
      setUnits(data);
      setIsLoading(false);
    });
  }, []);

  return {
    units: units ?? [],
    isLoading
  };
};
