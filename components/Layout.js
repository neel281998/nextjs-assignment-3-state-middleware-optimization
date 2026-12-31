import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useUser } from "../context/UserContext";

const navItems = [
  { href: "/", label: "Home", protected: false },
  { href: "/products", label: "Products", protected: false },
  { href: "/news", label: "News (ISR)", protected: false },
  { href: "/dashboard", label: "Dashboard", protected: true },
];

export default function Layout({ children }) {
  const router = useRouter();
  const { user, logout } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return router.pathname === "/";
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    await logout();
    window.location.assign("/login");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" prefetch={true} className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
            <Image
              src="/images/logo.svg"
              alt="NextOpt logo"
              width={32}
              height={32}
              priority
              className="rounded-lg"
            />
            <span>
              Next<span className="text-indigo-600">Opt</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1.5 md:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={item.protected ? Boolean(user) : true}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3">
                  <Image
                    src="/images/avatar.svg"
                    alt={`${user.name} avatar`}
                    width={26}
                    height={26}
                    className="rounded-full"
                  />
                  <span className="text-xs font-semibold text-slate-800" data-testid="header-user-name">
                    {user.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                prefetch={true}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
              >
                Sign In
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={item.protected ? Boolean(user) : true}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium ${
                    isActive(item.href) ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 border-t border-slate-100 pt-3">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image src="/images/avatar.svg" alt={user.name} width={28} height={28} className="rounded-full" />
                    <span className="text-sm font-semibold text-slate-800">{user.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  prefetch={true}
                  onClick={() => setMenuOpen(false)}
                  className="block w-full rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} NextOpt · State Management, Middleware &amp; Optimization</p>
          <p className="text-xs text-slate-500">Context API · Middleware · next/image · ISR · Prefetch</p>
        </div>
      </footer>
    </div>
  );
}
