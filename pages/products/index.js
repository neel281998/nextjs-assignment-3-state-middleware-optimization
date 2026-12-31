import Head from "next/head";
import Image from "next/image";

const featuredProducts = [
  {
    id: 1,
    name: "Pro Studio Laptop",
    price: "$1,499",
    tag: "Featured · 400×260",
    image: "/images/product-1.svg",
    width: 400,
    height: 260,
  },
  {
    id: 2,
    name: "ANC Headphones",
    price: "$299",
    tag: "Featured · 400×260",
    image: "/images/product-2.svg",
    width: 400,
    height: 260,
  },
];

const gridProducts = [
  {
    id: 3,
    name: "4K Action Camera",
    price: "$249",
    tag: "Lazy · 240×180",
    image: "/images/product-3.svg",
    width: 240,
    height: 180,
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "$199",
    tag: "Lazy · 240×180",
    image: "/images/product-4.svg",
    width: 240,
    height: 180,
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: "$149",
    tag: "Lazy · 240×180",
    image: "/images/product-5.svg",
    width: 240,
    height: 180,
  },
  {
    id: 6,
    name: "Compact Desk Speaker",
    price: "$89",
    tag: "Lazy · 240×180",
    image: "/images/product-6.svg",
    width: 240,
    height: 180,
  },
];

export default function ProductsPage() {
  return (
    <>
      <Head>
        <title>Optimized Gallery | NextOpt</title>
        <meta
          name="description"
          content="All images rendered with next/image using varied explicit dimensions and lazy loading."
        />
      </Head>

      <div>
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          next/image Optimization
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Optimized Product Gallery
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Zero raw <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">&lt;img&gt;</code>{" "}
          tags. Featured cards use <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">400×260</code>{" "}
          with priority loading; grid items below use{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">240×180</code> with{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">loading=&quot;lazy&quot;</code>.
        </p>

        <h2 className="mt-8 text-lg font-bold text-slate-900">Featured (Above the Fold)</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {featuredProducts.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={item.width}
                height={item.height}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="flex items-center justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                </div>
                <span className="text-xl font-extrabold text-slate-900">{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 text-lg font-bold text-slate-900">Catalog Grid (Lazy Loaded)</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gridProducts.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
              <div className="p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {item.tag}
                </span>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">{item.name}</h3>
                  <span className="text-sm font-extrabold text-indigo-600">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
