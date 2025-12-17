import React from 'react';

export const FilterPopup = ({ trigger, children, title }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const timeoutRef = React.useRef(null);

  const handleMouseEnter = React.useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsExpanded(true);
  }, []);

  const handleMouseLeave = React.useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {trigger}
      <div
        className={`absolute top-full right-0 mt-2 w-80 z-50 transition-all duration-200 ease-in-out ${
          isExpanded
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="bg-white rounded-lg shadow-xl border border-slate-200 p-4">
          <h3 className="text-md font-semibold text-slate-800 mb-3">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  );
};
