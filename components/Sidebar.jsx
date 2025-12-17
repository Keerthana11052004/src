import React from 'react';
import {
  LayoutDashboard,
  BarChart3,
  DollarSign,
  Package,
  Factory,
  ShoppingCart,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-indigo-600' },
  { id: 'sales', label: 'Sales Reports', icon: BarChart3, color: 'text-emerald-600' },
  { id: 'financial', label: 'Financial', icon: DollarSign, color: 'text-red-600' },
  { id: 'inventory', label: 'Inventory', icon: Package, color: 'text-purple-600' },
  { id: 'production', label: 'Production', icon: Factory, color: 'text-blue-600' },
  { id: 'purchasing', label: 'Purchasing', icon: ShoppingCart, color: 'text-orange-600' }
];

export const Sidebar = ({
  isOpen,
  activeSection,
  onSectionChange,
  onToggle
}) => {
  return (
    <div
      className={`fixed left-0 top-0 h-full bg-white dark:bg-slate-900 shadow-xl dark:shadow-none border-r border-slate-200 dark:border-slate-800 transition-all duration-300 z-50 ${
        isOpen ? 'w-64' : 'w-16'
      }`}
    >
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 shadow-sm ${
              isOpen ? 'w-12 h-12 text-3xl' : 'w-10 h-10 text-2xl'
            }`}
          >
            🏢
          </span>
          {isOpen && (
            <div className="flex-1">
              <h2 className="font-bold text-slate-800 dark:text-slate-100 text-lg">V-One</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Management Dashboard</p>
            </div>
          )}
        </div>
      </div>

      <nav className="p-2 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          const iconClasses = isActive
            ? 'text-blue-600 dark:text-blue-300'
            : `${item.color} dark:text-slate-300`;

          const labelClasses = isActive
            ? 'text-blue-700 dark:text-blue-200'
            : 'dark:text-slate-200';

          return (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-500/20 border-r-2 border-blue-600 dark:border-blue-400 text-blue-700 dark:text-blue-200'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon className={`w-5 h-5 ${iconClasses}`} />
              {isOpen && (
                <span className={`font-medium ${labelClasses}`}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <button
        onClick={onToggle}
        className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-full flex items-center justify-center shadow-sm dark:shadow-none hover:shadow-md dark:hover:shadow-lg transition-shadow duration-200"
      >
        {isOpen ? (
          <ChevronLeft className="w-3 h-3 text-slate-600 dark:text-slate-300" />
        ) : (
          <ChevronRight className="w-3 h-3 text-slate-600 dark:text-slate-300" />
        )}
      </button>
    </div>
  );
};
