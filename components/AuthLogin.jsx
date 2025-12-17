import React from 'react';
import { Building2, LogIn } from 'lucide-react';

export const AuthLogin = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl dark:shadow-xl/30 p-8 w-full max-w-md border border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4 shadow-lg shadow-blue-500/30">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Enterprise Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Multi-Domain Reporting Platform</p>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700 transition-colors duration-300">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Access Levels</h3>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <li>- Sales & Production Reports</li>
              <li>- Inventory & Material Management</li>
              <li>- Financial Analysis & GL Reports</li>
              <li>- Purchase & Vendor Analytics</li>
            </ul>
          </div>

          <button
            onClick={onLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            <LogIn className="w-5 h-5" />
            Sign In to Dashboard
          </button>

          <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
            Authentication handled by existing SSO system
          </p>
        </div>
      </div>
    </div>
  );
};
