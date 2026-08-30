import { AlertCircle, Braces, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import CopyButton from "../components/common/CopyButton";
import ToolHeader from "../components/common/ToolHeader";
import ToolPanel from "../components/common/ToolPanel";
import {
  processJson,
  type JsonAction,
} from "../utils/json";

const SAMPLE_JSON = `{
  "name": "DevToolkit",
  "version": "1.0.0",
  "features": [
    "JSON formatting",
    "UUID generation",
    "Base64 encoding",
    "Color conversion"
  ],
  "clientSide": true
}`;

const indentationOptions = [2, 4];

export default function JsonTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indentation, setIndentation] = useState(2);

  const inputLength = input.length;
  const outputLength = output.length;

  const status = useMemo(() => {
    if (!input.trim()) {
      return "Ready";
    }

    if (error) {
      return "Invalid JSON";
    }

    return "Valid JSON";
  }, [input, error]);

  const handleProcess = (action: JsonAction) => {
    const result = processJson(
      input,
      action,
      indentation,
    );

    if (!result.success) {
      setError(result.error ?? "Invalid JSON.");
      setOutput("");
      return;
    }

    setError("");
    setOutput(result.value ?? "");
  };

  const handleSample = () => {
    setInput(SAMPLE_JSON);
    setOutput("");
    setError("");
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  return (
    <div className="mx-auto max-w-7xl">
      <ToolHeader
        title="JSON Formatter"
        description="Validate, format and minify JSON directly in your browser. Nothing is uploaded or sent to a server."
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div
            className={`
              inline-flex items-center gap-2 rounded-full
              border px-3 py-1.5 text-xs font-medium
              ${
                status === "Invalid JSON"
                  ? "border-red-200 bg-red-50 text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
                  : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }
            `}
          >
            <span
              className={`
                h-1.5 w-1.5 rounded-full
                ${
                  status === "Invalid JSON"
                    ? "bg-red-500"
                    : "bg-emerald-500"
                }
              `}
            />

            {status}
          </div>

          <span className="text-xs text-slate-400">
            {inputLength.toLocaleString()} characters
          </span>
        </div>

        <button
          type="button"
          onClick={handleSample}
          className="
            inline-flex items-center gap-2 rounded-lg
            border border-slate-200 bg-white px-3 py-2
            text-xs font-medium text-slate-600
            transition hover:bg-slate-50
            dark:border-slate-800 dark:bg-slate-900
            dark:text-slate-300 dark:hover:bg-slate-800
          "
        >
          <Braces size={14} />
          Load sample
        </button>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ToolPanel
          title="Input"
          action={
            <button
              type="button"
              onClick={handleClear}
              disabled={!input && !output}
              className="
                inline-flex items-center gap-1.5
                text-xs font-medium text-slate-500
                transition hover:text-slate-900
                disabled:cursor-not-allowed disabled:opacity-40
                dark:text-slate-400 dark:hover:text-white
              "
            >
              <RotateCcw size={13} />
              Clear
            </button>
          }
        >
          <div className="p-4">
            <textarea
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setError("");
                setOutput("");
              }}
              placeholder='Paste JSON here, for example: {"name":"John"}'
              spellCheck={false}
              className="
                min-h-105 w-full resize-y rounded-xl
                border border-slate-200 bg-slate-50
                p-4 font-mono text-sm leading-6
                text-slate-800 outline-none
                placeholder:text-slate-400
                focus:border-slate-400
                dark:border-slate-800 dark:bg-slate-950
                dark:text-slate-200 dark:placeholder:text-slate-600
                dark:focus:border-slate-600
              "
            />

            {error && (
              <div className="mt-3 flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
                <AlertCircle
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <p>{error}</p>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleProcess("format")}
                disabled={!input.trim()}
                className="
                  rounded-lg bg-slate-950 px-4 py-2.5
                  text-sm font-medium text-white
                  transition hover:bg-slate-800
                  disabled:cursor-not-allowed disabled:opacity-40
                  dark:bg-white dark:text-slate-950
                  dark:hover:bg-slate-200
                "
              >
                Format JSON
              </button>

              <button
                type="button"
                onClick={() => handleProcess("minify")}
                disabled={!input.trim()}
                className="
                  rounded-lg border border-slate-200
                  bg-white px-4 py-2.5 text-sm
                  font-medium text-slate-700
                  transition hover:bg-slate-50
                  disabled:cursor-not-allowed disabled:opacity-40
                  dark:border-slate-700 dark:bg-slate-900
                  dark:text-slate-200 dark:hover:bg-slate-800
                "
              >
                Minify
              </button>

              <div className="ml-auto flex items-center gap-2">
                <label
                  htmlFor="indentation"
                  className="text-xs text-slate-500"
                >
                  Indent
                </label>

                <select
                  id="indentation"
                  value={indentation}
                  onChange={(event) =>
                    setIndentation(
                      Number(event.target.value),
                    )
                  }
                  className="
                    rounded-lg border border-slate-200
                    bg-white px-2.5 py-2 text-xs
                    font-medium text-slate-700 outline-none
                    dark:border-slate-700 dark:bg-slate-900
                    dark:text-slate-200
                  "
                >
                  {indentationOptions.map((value) => (
                    <option key={value} value={value}>
                      {value} spaces
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </ToolPanel>

        <ToolPanel
          title="Output"
          action={
            <div className="flex items-center gap-3">
              {output && (
                <span className="text-xs text-slate-400">
                  {outputLength.toLocaleString()} chars
                </span>
              )}

              <CopyButton value={output} />
            </div>
          }
        >
          <div className="p-4">
            {output ? (
              <textarea
                value={output}
                readOnly
                spellCheck={false}
                className="
                  min-h-105 w-full resize-y rounded-xl
                  border border-slate-200 bg-slate-50
                  p-4 font-mono text-sm leading-6
                  text-slate-800 outline-none
                  dark:border-slate-800 dark:bg-slate-950
                  dark:text-slate-200
                "
              />
            ) : (
              <div
                className="
                  flex min-h-105 flex-col
                  items-center justify-center rounded-xl
                  border border-dashed border-slate-200
                  bg-slate-50 px-6 text-center
                  dark:border-slate-800 dark:bg-slate-950
                "
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm dark:bg-slate-900">
                  <Braces size={20} />
                </div>

                <h4 className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Your result will appear here
                </h4>

                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
                  Paste JSON on the left and choose Format JSON
                  or Minify.
                </p>
              </div>
            )}
          </div>
        </ToolPanel>
      </div>
    </div>
  );
}