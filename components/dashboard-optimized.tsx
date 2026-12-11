import React from 'react';

/**
 * Optimized Dashboard Component for Janasagar Cooperative
 * Following DESIGN.md system and modern web accessibility guidelines
 */

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  href?: string;
  color?: 'cyan' | 'orange' | 'white';
}

/**
 * Dashboard summary card with proper semantic markup and accessibility
 */
export function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  href,
  color = 'white'
}: DashboardCardProps) {
  const bgColors = {
    cyan: 'bg-cyan-mist',
    orange: 'bg-orange-soft',
    white: 'bg-surface border border-border'
  };

  const CardWrapper = href ? 'a' : 'div';
  const cardProps: { className: string; href?: string } = href ? {
    href,
    className: `${bgColors[color]} rounded-lg p-8 block transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`
  } : {
    className: `${bgColors[color]} rounded-lg p-8`
  };

  return (
    <CardWrapper {...cardProps}>
      <article>
        <header className="flex items-start justify-between mb-4">
          <div className="flex-none w-14 h-14 rounded-full bg-cyan-soft text-primary-strong grid place-items-center" aria-hidden="true">
            {icon}
          </div>
          {href && (
            <svg className="flex-none w-5 h-5 text-ink-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
        </header>
        
        <h2 className="text-ui text-ink-secondary mb-2">
          {title}
        </h2>
        
        <p className="text-stat text-ink font-medium mb-2">
          <span className="sr-only">{title}: </span>
          {value}
        </p>
        
        <p className="text-body text-ink-secondary">
          {subtitle}
        </p>
      </article>
    </CardWrapper>
  );
}

interface DashboardProps {
  userName?: string;
  stats: {
    totalMembers: number;
    activeLoans: number;
    totalSavings: string;
    pendingApprovals: number;
  };
}

/**
 * Main Dashboard View - Properly structured with semantic HTML landmarks
 */
export function Dashboard({ stats }: DashboardProps) {
  const headingId = React.useId();

  return (
    <div className="min-h-screen bg-canvas">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-on-primary focus:rounded-pill"
      >
        मुख्य सामग्रीमा जानुहोस्
      </a>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page heading with proper hierarchy */}
        <header className="mb-8">
          <h1 id={headingId} className="text-heading-1 text-ink mb-2">
            प्रशासक ड्यासबोर्ड
          </h1>
          <p className="text-body-lg text-ink-secondary">
            यहाँविहार गरिएका परिवर्तनहरू तलको्रसाइमा लुम्ने देखिनेछन।
          </p>
        </header>

        {/* Dashboard grid with proper semantic structure */}
        <div
          className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          role="region"
          aria-labelledby={headingId}
        >
          <DashboardCard
            title="सूचना / रुलाइडर"
            value={stats.totalMembers}
            subtitle="गृहस्थको रुलाइडर र सूचना गृहस्थ देखिनेछ।"
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            }
            href="/members"
          />

          <DashboardCard
            title="म्याहली फोटो"
            value={stats.activeLoans}
            subtitle="कार्तिकोबत्सर काम्किका"
            color="cyan"
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
            href="/loans"
          />

          <DashboardCard
            title="अभिव्यक्ति"
            value={stats.totalSavings}
            subtitle="अभिव्यक्ति गृहस्थ देखिनेछ।"
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            }
            href="/comments"
          />

          <DashboardCard
            title="जम्मा रकम"
            value={stats.pendingApprovals}
            subtitle="पेन्डिङ आवेदनहरू"
            color="orange"
            icon={
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            href="/approvals"
          />
        </div>

        {/* Action buttons with proper semantic markup */}
        <section aria-labelledby="quick-actions-heading">
          <h2 id="quick-actions-heading" className="text-heading-2 text-ink mb-6">
            छिटो कार्यहरू
          </h2>
          
          <div className="flex flex-wrap gap-3">
            <a
              href="/new-member"
              className="inline-flex items-center justify-center gap-2.5 h-11 px-5 bg-primary text-on-primary rounded-pill text-ui transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              नयाँ परियोजना थप्नुहोस्
            </a>
            
            <a
              href="/new-loan"
              className="inline-flex items-center justify-center gap-2.5 h-11 px-5 bg-orange-soft text-secondary-strong rounded-pill text-ui transition-colors hover:bg-opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-strong"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              सदस्य थप्नुहोस्
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

/**
 * Visually hidden utility for screen reader only content
 * Follows WCAG guidelines for accessible hidden content
 */
export const visuallyHiddenStyles = `
  .sr-only:where(:not(:focus-within, :active)) {
    position: absolute !important;
    clip-path: inset(50%) !important;
    overflow: hidden !important;
    width: 1px !important;
    height: 1px !important;
    margin: -1px !important;
    padding: 0 !important;
    border: 0 !important;
    white-space: nowrap !important;
  }
`;

export default Dashboard;
