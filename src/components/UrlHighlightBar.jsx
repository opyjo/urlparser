const LEGEND_ITEMS = [
  { label: 'Connection', colorClass: 'text-segment-protocol' },
  { label: 'Section', colorClass: 'text-segment-subdomain' },
  { label: 'Main name', colorClass: 'text-segment-domain' },
  { label: 'Ending', colorClass: 'text-segment-tld' },
  { label: 'Door', colorClass: 'text-segment-port' },
  { label: 'Page', colorClass: 'text-segment-path' },
  { label: 'Filters', colorClass: 'text-segment-query' },
  { label: 'Jump', colorClass: 'text-segment-fragment' }
];

function UrlHighlightBar({ normalizedUrl, segments }) {
  if (!normalizedUrl || segments.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-soft backdrop-blur-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-600">Color-coded URL</h2>

      <div className="overflow-x-auto rounded-lg bg-slate-900/95 px-3 py-4">
        <code className="block whitespace-nowrap break-normal text-sm font-semibold sm:text-base">
          {segments.map((segment) => (
            <span key={segment.id} className={segment.colorClass}>
              {segment.text}
            </span>
          ))}
        </code>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {LEGEND_ITEMS.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1 text-xs text-slate-500">
            <span className={`h-2.5 w-2.5 rounded-full bg-current ${item.colorClass}`} aria-hidden="true" />
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}

export default UrlHighlightBar;
