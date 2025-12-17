import React from 'react';
import { Building } from 'lucide-react';
import { FilterPopup } from './FilterPopup';
import { useFilterContext } from '../../context/FilterContext';
import { usePlantUnits } from '../../hooks/usePlantUnits';

export const PlantFilter = () => {
  const { units } = usePlantUnits();
  const { selectedUnits, setSelectedUnits } = useFilterContext();

  const handleUnitChange = (unitId) => {
    setSelectedUnits(prev => {
      if (prev.includes(unitId)) {
        return prev.filter(id => id !== unitId);
      } else {
        return [...prev, unitId];
      }
    });
  };

  const trigger = (
    <button className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200">
      <Building className="w-5 h-5" />
    </button>
  );

  return (
    <FilterPopup trigger={trigger} title="Filter by Plant">
      <div className="space-y-2">
        {units.map(unit => (
          <label key={unit.id} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedUnits.includes(unit.id)}
              onChange={() => handleUnitChange(unit.id)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-700">{unit.name}</span>
          </label>
        ))}
      </div>
    </FilterPopup>
  );
};
