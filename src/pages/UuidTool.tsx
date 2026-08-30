import {
  Check,
  Copy,
  Fingerprint,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import ToolHeader from "../components/common/ToolHeader";
import ToolPanel from "../components/common/ToolPanel";
import { generateUuids } from "../utils/uuid";
import { useGlobalToast } from "../components/common/ToastProvider";

export default function UuidTool() {
  const [quantity, setQuantity] = useState(5);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copiedUuid, setCopiedUuid] = useState<string | null>(
    null,
  );
  const [error, setError] = useState("");
  const { showToast } = useGlobalToast();

  const handleGenerate = () => {
    try {
      const generated = generateUuids(quantity);

      setUuids(generated);
      setError("");
      setCopiedUuid(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate UUIDs.",
      );
    }
  };

  const handleCopy = async (uuid: string) => {
  try {
    await navigator.clipboard.writeText(uuid);

    setCopiedUuid(uuid);

    showToast("UUID copied to clipboard.");

    window.setTimeout(() => {
      setCopiedUuid(null);
    }, 1600);
  } catch {
    showToast(
      "Could not copy the UUID.",
      "error",
    );
  }
};

  const handleCopyAll = async () => {
  if (!uuids.length) return;

  try {
    await navigator.clipboard.writeText(
      uuids.join("\n"),
    );

    setCopiedUuid("all");

    showToast(
      `${uuids.length} UUIDs copied to clipboard.`,
    );

    window.setTimeout(() => {
      setCopiedUuid(null);
    }, 1600);
  } catch {
    showToast(
      "Could not copy the UUIDs.",
      "error",
    );
  }
};

  const handleClear = () => {
    setUuids([]);
    setError("");
    setCopiedUuid(null);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <ToolHeader
        title="UUID Generator"
        description="Generate random UUIDs instantly using your browser. No requests are made to a server."
      />

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        {/* Settings */}
        <ToolPanel title="Settings">
          <div className="p-5">
            <label
              htmlFor="uuid-quantity"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Number of UUIDs
            </label>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1),
                  )
                }
                disabled={quantity <= 1}
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-lg border border-slate-200
                  bg-white text-lg text-slate-600
                  transition hover:bg-slate-50
                  disabled:cursor-not-allowed disabled:opacity-40
                  dark:border-slate-700 dark:bg-slate-900
                  dark:text-slate-300 dark:hover:bg-slate-800
                "
                aria-label="Decrease quantity"
              >
                −
              </button>

              <input
                id="uuid-quantity"
                type="number"
                min={1}
                max={50}
                value={quantity}
                onChange={(event) => {
                  const value = Number(event.target.value);

                  if (Number.isNaN(value)) {
                    setQuantity(1);
                    return;
                  }

                  setQuantity(
                    Math.min(50, Math.max(1, value)),
                  );
                }}
                className="
                  h-10 min-w-0 flex-1 rounded-lg
                  border border-slate-200 bg-slate-50
                  px-3 text-center text-sm font-medium
                  text-slate-800 outline-none
                  focus:border-slate-400
                  dark:border-slate-700 dark:bg-slate-950
                  dark:text-white dark:focus:border-slate-600
                "
              />

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.min(50, current + 1),
                  )
                }
                disabled={quantity >= 50}
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-lg border border-slate-200
                  bg-white text-lg text-slate-600
                  transition hover:bg-slate-50
                  disabled:cursor-not-allowed disabled:opacity-40
                  dark:border-slate-700 dark:bg-slate-900
                  dark:text-slate-300 dark:hover:bg-slate-800
                "
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Generate between 1 and 50 UUIDs at a time.
            </p>

            <button
              type="button"
              onClick={handleGenerate}
              className="
                mt-6 flex w-full items-center
                justify-center gap-2 rounded-lg
                bg-slate-950 px-4 py-2.5
                text-sm font-medium text-white
                transition hover:bg-slate-800
                dark:bg-white dark:text-slate-950
                dark:hover:bg-slate-200
              "
            >
              <RefreshCw size={16} />
              Generate UUIDs
            </button>

            {uuids.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="
                  mt-2 flex w-full items-center
                  justify-center gap-2 rounded-lg
                  border border-slate-200 bg-white
                  px-4 py-2.5 text-sm font-medium
                  text-slate-600 transition
                  hover:bg-slate-50
                  dark:border-slate-700 dark:bg-slate-900
                  dark:text-slate-300 dark:hover:bg-slate-800
                "
              >
                <Trash2 size={15} />
                Clear
              </button>
            )}

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
                {error}
              </div>
            )}
          </div>
        </ToolPanel>

        {/* Results */}
        <ToolPanel
          title={
            uuids.length
              ? `${uuids.length} UUID${uuids.length === 1 ? "" : "s"}`
              : "Generated UUIDs"
          }
          action={
            uuids.length > 0 ? (
              <button
                type="button"
                onClick={handleCopyAll}
                className="
                  inline-flex items-center gap-2
                  rounded-lg border border-slate-200
                  bg-white px-3 py-2 text-xs
                  font-medium text-slate-600
                  transition hover:bg-slate-50
                  dark:border-slate-700 dark:bg-slate-900
                  dark:text-slate-300 dark:hover:bg-slate-800
                "
              >
                {copiedUuid === "all" ? (
                  <>
                    <Check size={14} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copy all
                  </>
                )}
              </button>
            ) : null
          }
        >
          <div className="p-4">
            {uuids.length > 0 ? (
              <div className="space-y-2">
                {uuids.map((uuid, index) => (
                  <div
                    key={uuid}
                    className="
                      group flex items-center gap-3
                      rounded-xl border border-slate-200
                      bg-slate-50 px-3 py-3
                      dark:border-slate-800
                      dark:bg-slate-950
                    "
                  >
                    <span className="w-7 shrink-0 text-xs text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-slate-700 dark:text-slate-300">
                      {uuid}
                    </code>

                    <button
                      type="button"
                      onClick={() => handleCopy(uuid)}
                      className="
                        flex shrink-0 items-center gap-1.5
                        rounded-lg border border-slate-200
                        bg-white px-2.5 py-1.5 text-xs
                        font-medium text-slate-500
                        transition hover:text-slate-900
                        dark:border-slate-700 dark:bg-slate-900
                        dark:text-slate-400
                        dark:hover:text-white
                      "
                      aria-label={`Copy UUID ${index + 1}`}
                    >
                      {copiedUuid === uuid ? (
                        <>
                          <Check size={13} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="
                  flex min-h-100 flex-col
                  items-center justify-center rounded-xl
                  border border-dashed border-slate-200
                  bg-slate-50 px-6 text-center
                  dark:border-slate-800 dark:bg-slate-950
                "
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm dark:bg-slate-900">
                  <Fingerprint size={21} />
                </div>

                <h4 className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  No UUIDs generated yet
                </h4>

                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
                  Choose how many UUIDs you need and click
                  Generate UUIDs.
                </p>
              </div>
            )}
          </div>
        </ToolPanel>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
          UUIDs are generated locally with the browser's
          cryptographic random number generator. Generated
          values are not stored or transmitted.
        </p>
      </div>
    </div>
  );
}