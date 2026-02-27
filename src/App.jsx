import { useMemo, useState } from 'react';
import ComponentCard from './components/ComponentCard';
import UrlHighlightBar from './components/UrlHighlightBar';
import { buildDisplaySegments, parseUserUrl } from './lib/urlParser';

function App() {
  const [urlInput, setUrlInput] = useState('');
  const [normalizedUrl, setNormalizedUrl] = useState('');
  const [components, setComponents] = useState([]);
  const [error, setError] = useState('');

  const segments = useMemo(() => buildDisplaySegments(components), [components]);

  const handleParse = () => {
    const result = parseUserUrl(urlInput);

    if (result.error) {
      setError(result.error);
      setComponents([]);
      setNormalizedUrl('');
      return;
    }

    setError('');
    setComponents(result.components);
    setNormalizedUrl(result.normalizedUrl);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleParse();
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-10 sm:px-6 lg:px-10">
      <section className="mb-8 overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/90 via-white/80 to-sky-50/80 p-8 shadow-soft backdrop-blur-md sm:p-10">
        <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-sky-100/80 px-3 py-1">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-500" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">URL Explainer</span>
        </div>
        <h1 className="mb-3 mt-3 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-[2.5rem]">
          Turn any web address
          <br />
          into <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">plain English</span>
        </h1>
        <p className="mb-8 max-w-xl text-[0.95rem] leading-relaxed text-slate-500">
          Paste a URL and this page will break it into friendly pieces, explain each one with analogies, and show
          exactly what each part does.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="url-input" className="sr-only">
            Paste any URL here
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0 sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:p-1.5 sm:shadow-lg sm:shadow-slate-200/50 sm:transition sm:focus-within:border-sky-400 sm:focus-within:ring-4 sm:focus-within:ring-sky-100/60">
            <input
              id="url-input"
              type="text"
              value={urlInput}
              onChange={(event) => setUrlInput(event.target.value)}
              placeholder="Paste any URL here..."
              className="w-full rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 sm:border-0 sm:bg-transparent sm:py-3 sm:focus:ring-0"
              autoComplete="off"
            />

            <button
              type="submit"
              className="group/btn shrink-0 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-7 py-3 font-semibold text-white shadow-md shadow-sky-600/25 transition hover:shadow-lg hover:shadow-sky-600/30 hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-sky-300"
            >
              <span className="flex items-center gap-2">
                Parse URL
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </div>

          {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        </form>
      </section>

      {components.length > 0 ? (
        <section className="mb-8">
          <UrlHighlightBar normalizedUrl={normalizedUrl} segments={segments} />
        </section>
      ) : null}

      {components.length > 0 ? (
        <section>
          <h2 className="mb-4 text-xl font-bold text-slate-900">What each part means</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((item) => (
              <ComponentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

export default App;
