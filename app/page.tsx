'use client';

import { useState, useTransition } from "react";  
import { handleSearch } from "./actions";
import ProductTile from "./components/product-tile";

export default function Home() {
  const [isPending, startTransition] = useTransition();
  const [searchComplete, setSearchComplete] = useState(false);
  const [result, setResult] = useState<any[]>([]);
  const handleSearchWrapper = (formData: FormData) => {
    startTransition(async () => {
      const searchData = await handleSearch(formData);
      // console.log("Search result:", searchData);
      startTransition(() => {
        setResult(JSON.parse(searchData));
        setSearchComplete(true);
      });
    });
  };
  return (
    <main className="flex-1 bg-zinc-50 px-5 py-12 font-sans dark:bg-black sm:px-8 sm:py-16">
      <div className="mx-auto w-full max-w-6xl space-y-12">
        <section aria-labelledby="page-title" className="max-w-2xl space-y-6">
          <div className="space-y-2">
            <h1
              id="page-title"
              className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
            >
              Marketplace Search
            </h1>
            {/* <p className="text-zinc-700 dark:text-zinc-300">
              Browse {products.length} local listings and find something you
              love.
            </p> */}
          </div>
          <form
            action={handleSearchWrapper}
            aria-busy={isPending}
            className="flex w-full gap-2"
          >
            <label className="sr-only" htmlFor="product-search">
              Search products
            </label>
            <input
              className="min-w-0 flex-1 rounded-md border border-zinc-400 bg-white px-4 py-3 text-zinc-950 placeholder:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:border-zinc-600 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-400 dark:focus-visible:outline-white"
              id="product-search"
              name="query"
              type="search"
              placeholder="Search products..."
              required
            />
            <button
              className="flex items-center gap-2 rounded-md bg-zinc-950 px-5 py-3 font-medium text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
              disabled={isPending}
              type="submit"
            >
              {isPending && (
                <svg
                  aria-hidden="true"
                  className="size-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              )}
              {isPending ? "Searching..." : "Search"}
            </button>
          </form>
        </section>

        <section aria-labelledby="products-heading">
          <h2
            id="products-heading"
            className="mb-5 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            {searchComplete ? "Search results" : ""}
          </h2>
          <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {result && result.map((product) => (
              <li key={product.id}>
                <ProductTile product={product} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
