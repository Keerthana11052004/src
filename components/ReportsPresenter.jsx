import React from 'react';
import { DashboardOverview } from './dashboard/DashboardOverview';
import { SalesReports } from './dashboard/SalesReports';
import { FinancialReports } from './dashboard/FinancialReports';
import { InventoryReports } from './dashboard/InventoryReports';
import { ProductionReports } from './dashboard/ProductionReports';
import { PurchasingReports } from './dashboard/PurchasingReports';

const SECTION_DEFINITIONS = [
  {
    id: 'dashboard',
    label: 'Executive Dashboard',
    component: DashboardOverview,
    props: (shared) => ({
      salesData: shared.salesData,
    }),
  },
  {
    id: 'sales',
    label: 'Sales Reports',
    component: SalesReports,
    props: (shared) => ({
      rptData: shared.salesData,
      isRefreshing: shared.isRefreshing,
    }),
  },
  {
    id: 'production',
    label: 'Production Reports',
    component: ProductionReports,
    props: () => ({}),
  },
  {
    id: 'inventory',
    label: 'Inventory & Material Flow',
    component: InventoryReports,
    props: () => ({}),
  },
  {
    id: 'purchasing',
    label: 'Purchasing Dashboard',
    component: PurchasingReports,
    props: () => ({}),
  },
  {
    id: 'financial',
    label: 'Financial Analysis',
    component: FinancialReports,
    props: () => ({}),
  },
];

export const ReportsPresenter = ({
  activeSection,
  onActiveSectionChange,
  salesData,
  isRefreshing,
  remountKey,
}) => {

  const sharedProps = React.useMemo(
    () => ({
      salesData,
      isRefreshing,
    }),
    [salesData, isRefreshing]
  );

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          onActiveSectionChange(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-40% 0px -55% 0px',
        threshold: [0.2, 0.4, 0.6],
      }
    );

    SECTION_DEFINITIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [onActiveSectionChange]);

  return (
    <div key={remountKey} className="relative flex-1">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8">
        {SECTION_DEFINITIONS.map((section, index) => {
          const SectionComponent = section.component;
          const props = section.props(sharedProps);
          const isLastSection = index === SECTION_DEFINITIONS.length - 1;

          return (
            <React.Fragment key={section.id}>
              <section
                id={section.id}
                className="scroll-mt-40"
                aria-label={section.label}
              >
                <SectionComponent {...props} />
              </section>
              {!isLastSection && (
                <hr className="border-slate-200 dark:border-slate-700" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
