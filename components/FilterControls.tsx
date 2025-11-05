
import React from 'react';
import { FilterStatus } from '../types';
import { FILTERS } from '../constants';

interface FilterControlsProps {
  activeFilter: FilterStatus;
  onSetFilter: (filter: FilterStatus) => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({ activeFilter, onSetFilter }) => {
  return (
    <div className="flex justify-center gap-2 mb-6 bg-slate-800/50 p-2 rounded-lg">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          onClick={() => onSetFilter(filter)}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-300 ${
            activeFilter === filter
              ? 'bg-sky-600 text-white shadow-md'
              : 'bg-transparent text-slate-400 hover:bg-slate-700 hover:text-white'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};
   