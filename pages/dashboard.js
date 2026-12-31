import { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import useSWR from "swr";
import { useUser } from "../context/UserContext";

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function DashboardPage() {
  const { user, updateUser } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [saving, setSaving] = useState(false);

  const { data: posts } = useSWR("https://jsonplaceholder.typicode.com/posts?_limit=5", fetcher, {
    revalidateOnFocus: false,
  });

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: "", message: "" });
    try {
      await updateUser({ name, email });
      setStatus({
        type: "success",
        message: "Global UserContext updated! Notice your new name in the header immediately.",
      });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Head>
        <title>Protected Dashboard | NextOpt</title>
        <meta name="description" content="Middleware-protected dashboard managing global UserContext state." />
      </Head>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Verified by Edge Middleware
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            Protected Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Only visitors with a valid <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">auth_token</code>{" "}
            cookie can view this route.
          </p>
        </div>

        {user && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <Image src="/images/avatar.svg" alt={user.name} width={44} height={44} className="rounded-full" />
            <div>
              <p className="text-sm font-bold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Update Global User State</h2>
          <p className="mt-1 text-xs text-slate-500">
            Updates both React Context API state and the signed JWT cookie so the header
            reflects your changes across every page and reload.
          </p>

          {status.message && (
            <div
              role="status"
              className={`mt-4 rounded-lg border p-3 text-xs font-medium ${
                status.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-rose-200 bg-rose-50 text-rose-700"
              }`}
            >
              {status.message}
            </div>
          )}

          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <div>
              <label htmlFor="profile-name" className="block text-sm font-semibold text-slate-700">
                Display Name
              </label>
              <input
                id="profile-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label htmlFor="profile-email" className="block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Update UserContext"}
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Recent Activity (SWR)</h2>
          <p className="mt-1 text-xs text-slate-500">
            Fetched client-side after middleware validated your session.
          </p>

          <ul className="mt-4 divide-y divide-slate-100">
            {Array.isArray(posts) ? (
              posts.map((post) => (
                <li key={post.id} className="py-3">
                  <p className="text-sm font-semibold capitalize text-slate-800">{post.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{post.body}</p>
                </li>
              ))
            ) : (
              <li className="py-6 text-center text-sm text-slate-500">Loading recent items...</li>
            )}
          </ul>
        </section>
      </div>
    </>
  );
}
