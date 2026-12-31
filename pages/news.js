import Head from "next/head";

const fallbackNews = [
  {
    id: 1,
    title: "Incremental Static Regeneration keeps pages fresh at edge speed",
    body: "Combine static generation speed with automatic background regeneration using revalidate: 10 in getStaticProps.",
  },
  {
    id: 2,
    title: "Next.js Edge Middleware enforces auth before page rendering",
    body: "Inspect signed HttpOnly cookies directly at the edge and redirect unauthenticated visitors instantly.",
  },
  {
    id: 3,
    title: "Automatic Image Optimization prevents layout shifts",
    body: "Explicit width and height attributes let browsers reserve space before assets load, boosting Core Web Vitals.",
  },
];

export default function NewsPage({ articles, lastUpdated, source }) {
  const formattedTime = new Date(lastUpdated).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "medium",
  });

  return (
    <>
      <Head>
        <title>ISR News | NextOpt</title>
        <meta
          name="description"
          content="News page powered by Incremental Static Regeneration (revalidate: 10)."
        />
      </Head>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
            ISR · revalidate: 10 seconds
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            Latest News Feed
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Served as static HTML and regenerated automatically every 10 seconds when new
            requests arrive.
          </p>
        </div>

        <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs text-sky-900">
          <p className="font-semibold uppercase tracking-wide text-sky-700">Last Updated</p>
          <p className="mt-0.5 font-mono text-sm font-bold" data-testid="isr-timestamp">
            {formattedTime}
          </p>
          <p className="mt-0.5 text-[11px] text-sky-700">
            ISO: {lastUpdated} · Source: {source}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <span className="w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              Story #{article.id}
            </span>
            <h2 className="mt-3 text-base font-bold capitalize leading-snug text-slate-900">
              {article.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              {article.body}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}

export async function getStaticProps() {
  let articles = fallbackNews;
  let source = "fallback";

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=9", {
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        articles = data;
        source = "jsonplaceholder";
      }
    }
  } catch {
    // Graceful fallback when upstream API is unavailable.
  }

  return {
    props: {
      articles,
      lastUpdated: new Date().toISOString(),
      source,
    },
    revalidate: 10,
  };
}
