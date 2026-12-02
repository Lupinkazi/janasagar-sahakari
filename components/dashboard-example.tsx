/**
 * Example: How to use the optimized dashboard in your app
 */
'use client';

import React from 'react';
import Dashboard from './dashboard-optimized';

// Example page component
export default function DashboardPage() {
  // In a real app, fetch this from your API
  const stats = {
    totalMembers: 7,
    activeLoans: 93,
    totalSavings: "१४",
    pendingApprovals: 6
  };

  // Get user name from auth context or props
  const userName = "अनिल शर्मा";

  return (
    <Dashboard 
      userName={userName}
      stats={stats}
    />
  );
}

/**
 * Alternative: Dashboard with data fetching
 */
export function DashboardPageWithFetch() {
  const [stats, setStats] = React.useState({
    totalMembers: 0,
    activeLoans: 0,
    totalSavings: "०",
    pendingApprovals: 0
  });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Fetch dashboard data
    async function fetchData() {
      try {
        const response = await fetch('/api/dashboard/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div role="status" aria-live="polite">
          <svg className="animate-spin h-12 w-12 text-primary" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="sr-only">लोड हुँदैछ...</span>
        </div>
      </div>
    );
  }

  return <Dashboard userName="अनिल शर्मा" stats={stats} />;
}

/**
 * Individual card component example (if you need standalone cards)
 */
export function StandaloneCardExample() {
  return (
    <div className="p-8 bg-canvas">
      {/* Import the DashboardCard component from dashboard-optimized.tsx */}
      {/* 
      <DashboardCard
        title="सूचना / रुलाइडर"
        value={7}
        subtitle="गृहस्थको रुलाइडर र सूचना गृहस्थ देखिनेछ।"
        icon={<UserIcon />}
        href="/members"
      />
      */}
    </div>
  );
}
