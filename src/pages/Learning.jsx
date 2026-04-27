import { BookOpen, Palette, ShieldCheck, Sparkles } from 'lucide-react';

export default function Learning({ onNavigate }) {
  return (
    <div className="dash-page min-h-[60vh] max-w-5xl">
      <header className="mb-10">
        <h1 className="text-3xl font-black tracking-tight text-[#1a1a1a]">Learning center</h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-slate-500">
          Short guides for template selection, the strap workspace, and exporting your order — same flows as the main app, without changing saved designs.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="dash-supporting-widget rounded-3xl border border-[#eef2f6] bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#007bff]">
            <Palette size={22} />
          </div>
          <h2 className="text-lg font-black text-[#1a1a1a]">Template selection</h2>
          <p className="mt-2 text-sm text-slate-600">
            Start from lanyard presets on the dashboard, then refine straps and badge layouts in the designer. Your draft stays in browser storage until you place an order.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('Dashboard')}
            className="dash-btn-primary mt-6 w-full sm:w-auto"
          >
            Go to templates
          </button>
        </article>

        <article className="dash-supporting-widget rounded-3xl border border-[#eef2f6] bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#28a745]">
            <Sparkles size={22} />
          </div>
          <h2 className="text-lg font-black text-[#1a1a1a]">Strap workspace</h2>
          <p className="mt-2 text-sm text-slate-600">
            Uploads, vector elements, and inspiration presets share one analytics strip so you always see counts and trends at a glance.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('Customizer')}
            className="dash-btn-primary mt-6 w-full sm:w-auto"
          >
            Open design workspace
          </button>
        </article>

        <article className="dash-supporting-widget rounded-3xl border border-[#eef2f6] bg-white p-6 shadow-sm md:col-span-2">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <BookOpen size={22} />
          </div>
          <h2 className="text-lg font-black text-[#1a1a1a]">Export &amp; order</h2>
          <p className="mt-2 text-sm text-slate-600">
            Review pricing and place your order from the last step of the configurator. Status updates continue to appear on your dashboard.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#28a745]">
            <ShieldCheck size={16} />
            No account data is sent to this help page — it is static content only.
          </div>
        </article>
      </div>
    </div>
  );
}
