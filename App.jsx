import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import { DashboardHeader } from './components/DashboardHeader';
import { AuthLogin } from './components/AuthLogin';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { FilterProvider } from './context/FilterContext';
import { ReportsPresenter } from './components/ReportsPresenter';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [salesData, setSalesData] = useState([]);
  const [isFetchingSalesData, setIsFetchingSalesData] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [remountKey, setRemountKey] = useState(0);

  const loadSalesData = useCallback(async () => {
    try {
      setIsFetchingSalesData(true);
      const response = await fetch('/api/sales_plant');
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      const payload = await response.json();
      setSalesData(Array.isArray(payload?.records) ? payload.records : []);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsFetchingSalesData(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) loadSalesData();
  }, [isAuthenticated, loadSalesData]);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  useEffect(() => {
    if (isFetchingSalesData) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isFetchingSalesData]);

  const handleRefreshData = useCallback(() => {
    if (!isFetchingSalesData) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      loadSalesData();
    }
  }, [isFetchingSalesData, loadSalesData]);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setSalesData([]);
    setLastUpdated(null);
  }, []);

  const handleLogin = useCallback(() => setIsAuthenticated(true), []);

  const handleSectionChange = useCallback((sectionId) => {
    setActiveSection((prev) => (prev === sectionId ? prev : sectionId));
  }, []);

  const handleNavigate = useCallback(() => {
    setRemountKey(prev => prev + 1);
  }, []);

  if (!isAuthenticated) {
    return <ErrorBoundary><AuthLogin onLogin={handleLogin} /></ErrorBoundary>;
  }

  return (
    <ErrorBoundary>
      <FilterProvider>
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
          <DashboardHeader
            activeSection={activeSection}
            onLogout={handleLogout}
            onRefresh={handleRefreshData}
            isRefreshing={isFetchingSalesData}
            lastUpdated={lastUpdated}
            onSectionChange={handleSectionChange}
            onNavigate={handleNavigate}
          />
          <main className="flex-1 overflow-hidden flex flex-col">
            <div className={`flex-1 overflow-auto ${isFetchingSalesData ? 'opacity-40 pointer-events-none' : ''}`}>
              <ReportsPresenter
                activeSection={activeSection}
                onActiveSectionChange={handleSectionChange}
                salesData={salesData}
                isRefreshing={isFetchingSalesData}
                remountKey={remountKey}
              />
            </div>
          </main>
          {isFetchingSalesData && (
            <div className="fixed inset-0 flex items-center justify-center z-50 bg-slate-900/20 backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 px-5 py-6 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.95)] w-full max-w-4xl mx-4">
                <div className="pointer-events-none absolute -left-24 -top-28 h-48 w-48 rounded-full bg-gradient-to-br from-sky-500/40 via-indigo-400/20 to-emerald-300/25 blur-3xl" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-16 top-12 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/35 via-purple-500/20 to-cyan-300/25 blur-3xl" aria-hidden="true" />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-300">Live Sync</p>
                    <p className="text-lg font-semibold text-white">Updating Business Analytics &amp; Insights... Wait for 10 Seconds...</p>
                    <p className="text-sm text-slate-300">We are hydrating the latest KPIs and trends.</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100">
                    <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>Hyper-optimising insights</span>
                  </div>
                </div>
                <div className="relative mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-700/60">
                  <div className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-sky-300 via-emerald-200 to-blue-500 opacity-90 animate-[dashboard-progress_1.6s_ease-in-out_infinite]" />
                </div>
              </div>
            </div>
          )}
        </div>
      </FilterProvider>
    </ErrorBoundary>
  );
}

export default App;
