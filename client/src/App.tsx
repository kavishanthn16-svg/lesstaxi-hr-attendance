import { useQuery } from '@tanstack/react-query';
import { Activity, BriefcaseBusiness, RefreshCw, ShieldCheck } from 'lucide-react';
import { getHealth } from './api';

export function App() {
  const healthQuery = useQuery({ queryKey: ['health'], queryFn: getHealth, retry: false });
  const isConnected = healthQuery.data?.status === 'ok';

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 flex items-center gap-3">
          <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
            <BriefcaseBusiness size={28} />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">LessTaxi</p>
            <h1 className="text-2xl font-semibold">HR & Attendance</h1>
          </div>
        </header>
        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
          <p className="mb-3 text-sm font-medium text-cyan-300">Stage 01 · Project foundation</p>
          <h2 className="mb-4 text-4xl font-bold tracking-tight">
            A secure foundation for better people operations.
          </h2>
          <p className="mb-8 max-w-2xl leading-7 text-slate-400">
            The application shell is ready. Backend connectivity is checked live so the development
            environment gives immediate, useful feedback.
          </p>
          <div
            className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
            role="status"
            aria-live="polite"
          >
            <Activity size={20} className={isConnected ? 'text-emerald-400' : 'text-amber-400'} />
            <span className="font-medium">Backend status:</span>
            {healthQuery.isPending && (
              <span className="text-slate-400">Checking connectivity…</span>
            )}
            {isConnected && <span className="text-emerald-400">Connected</span>}
            {healthQuery.isError && (
              <>
                <span className="text-rose-400">Unavailable</span>
                <button
                  type="button"
                  onClick={() => void healthQuery.refetch()}
                  className="ml-auto inline-flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium hover:bg-slate-700"
                >
                  <RefreshCw size={15} /> Retry
                </button>
              </>
            )}
          </div>
        </section>
        <footer className="mt-6 flex items-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={16} /> Security middleware and environment validation are enabled.
        </footer>
      </div>
    </main>
  );
}
