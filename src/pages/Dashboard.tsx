import {
  ArrowRight,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { tools } from "../data/tools";

export default function Dashboard() {
  const [search, setSearch] = useState("");

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return tools;
    }

    return tools.filter((tool) => {
      return (
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query)
      );
    });
  }, [search]);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-slate-100 blur-3xl dark:bg-slate-800" />

        <div className="relative px-6 py-10 sm:px-10 sm:py-14">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <Terminal size={19} />
          </div>

          <div className="mt-6 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              <Sparkles size={12} />
              Developer utilities
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Small tools for everyday development.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-base dark:text-slate-400">
              A collection of fast, browser-based utilities for
              formatting data, generating identifiers, converting
              encodings and working with colors.
            </p>
          </div>

          {/* Search */}
          <div className="relative mt-8 max-w-xl">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search tools..."
              className="
                h-12 w-full rounded-xl
                border border-slate-200
                bg-slate-50 pl-10 pr-10
                text-sm text-slate-800
                outline-none transition
                placeholder:text-slate-400
                focus:border-slate-400
                focus:bg-white
                dark:border-slate-700
                dark:bg-slate-950
                dark:text-white
                dark:placeholder:text-slate-600
                dark:focus:border-slate-600
                dark:focus:bg-slate-950
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="
                  absolute right-3 top-1/2
                  -translate-y-1/2
                  text-slate-400 transition
                  hover:text-slate-700
                  dark:hover:text-white
                "
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              All tools
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredTools.length}{" "}
              {filteredTools.length === 1
                ? "tool"
                : "tools"}{" "}
              available
            </p>
          </div>
        </div>

        {filteredTools.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  key={tool.id}
                  to={tool.path}
                  className="
                    group rounded-2xl border
                    border-slate-200 bg-white
                    p-5 transition duration-200
                    hover:-translate-y-0.5
                    hover:border-slate-300
                    hover:shadow-lg
                    hover:shadow-slate-900/5
                    dark:border-slate-800
                    dark:bg-slate-900
                    dark:hover:border-slate-700
                  "
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-slate-950 group-hover:text-white dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-white dark:group-hover:text-slate-950">
                      <Icon size={18} />
                    </div>

                    <ArrowRight
                      size={17}
                      className="
                        text-slate-300
                        transition
                        group-hover:translate-x-1
                        group-hover:text-slate-600
                        dark:text-slate-700
                        dark:group-hover:text-slate-300
                      "
                    />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {tool.name}
                      </h3>

                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {tool.category}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 text-xs font-medium text-slate-400 transition group-hover:text-slate-700 dark:group-hover:text-slate-200">
                    Open tool →
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
            <Search
              size={22}
              className="mx-auto text-slate-300 dark:text-slate-600"
            />

            <h3 className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
              No tools found
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              Try searching for JSON, UUID, Base64 or color.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
              className="
                mt-4 text-xs font-medium
                text-slate-600 underline
                underline-offset-4
                dark:text-slate-300
              "
            >
              Clear search
            </button>
          </div>
        )}
      </section>

      {/* Privacy note */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex gap-3">
          <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />

          <div>
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Built for privacy
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-400">
              These tools process your data in the browser.
              Nothing needs to be uploaded to use them.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}