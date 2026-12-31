import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useUser } from "../context/UserContext";

const features = [
  {
    title: "Global State (Context API)",
    desc: "UserContext wraps _app.js, displays the logged-in user in the header across all routes, and supports live profile updates.",
    href: "/dashboard",
    cta: "Try Dashboard",
    badge: "Protected Route",
  },
  {
    title: "Edge Middleware Auth",
    desc: "middleware.js verifies the HttpOnly JWT cookie at the edge and redirects unauthenticated visitors to /login.",
    href: "/login",
    cta: "Go to Login",
    badge: "JWT Cookie",
  },
  {
    title: "next/image Optimization",
    desc: "All images use next/image with varied explicit width & height props and lazy loading for optimal Core Web Vitals.",
    href: "/products",
    cta: "View Gallery",
    badge: "Zero <img> Tags",
  },
  {
    title: "ISR (revalidate: 10)",
    desc: "The /news page regenerates automatically every 10 seconds and displays the exact last-updated timestamp.",
    href: "/news",
    cta: "Open /news",
    badge: "10s Revalidation",
  },
];

export default function HomePage() {
  const { user } = useUser();

  return (
    <>
      <Head>
        <title>NextOpt | State, Middleware &amp; Performance</title>
        <meta
          name="description"
          content="Global state management with Context API, route protection via Edge Middleware, next/image optimization, ISR, and prefetching."
        />
      </Head>

      <section className="grid items-center gap-8 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-lg sm:p-10 lg:grid-cols-2 lg:p-12">
        <div>
          <span className="inline-block rounded-full bg-indigo-500/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-200">
            Assignment 3 · State, Middleware &amp; Optimization
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Faster, Protected &amp; Stateful Next.js
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Demonstrates Context API global user state, Edge Middleware route guards,
            optimized <code className="rounded bg-white/10 px-1.5 py-0.5 text-indigo-200">next/image</code>{" "}
            components, Incremental Static Regeneration, and{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-indigo-200">prefetch={"{true}"}</code>{" "}
            navigation.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              prefetch={Boolean(user)}
              className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-indigo-400"
            >
              Open Protected Dashboard
            </Link>
            <Link
              href="/news"
              prefetch={true}
              className="rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Explore ISR News
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/images/hero-banner.svg"
            alt="Dashboard preview showcasing Context API, Edge Middleware, ISR News, and 98 Performance target"
            width={560}
            height={320}
            priority
            className="h-auto w-full max-w-lg rounded-xl shadow-2xl"
          />
        </div>
      </section>

      <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                {item.badge}
              </span>
              <h2 className="mt-3 text-base font-bold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
            <Link
              href={item.href}
              prefetch={item.href === "/dashboard" ? Boolean(user) : true}
              className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              {item.cta} →
            </Link>
          </div>
        ))}
      </section>
    </>
  );
}
