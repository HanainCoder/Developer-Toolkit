import {
  ArrowDownUp,
  Binary,
  Check,
  Copy,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import ToolHeader from "../components/common/ToolHeader";
import ToolPanel from "../components/common/ToolPanel";
import { useGlobalToast } from "../components/common/ToastProvider";
import {
  decodeBase64,
  encodeBase64,
  isValidBase64,
} from "../utils/base64";

type Mode = "encode" | "decode";

const SAMPLE_TEXT = "Hello from DevToolkit! 🚀";

const SAMPLE_BASE64 =
  "SGVsbG8gZnJvbSBEZXZUb29sa2l0ISDwn5qA";

export default function Base64Tool() {
  const [mode, setMode] = useState<Mode>("encode");

  const [input, setInput] = useState("");

  const [output, setOutput] = useState("");

  const [error, setError] = useState("");

  const [copied, setCopied] = useState(false);
  const { showToast } = useGlobalToast();

  const handleProcess = () => {
    if (!input.trim()) {
      setError("Enter some text before processing.");
      setOutput("");
      return;
    }

    try {
      if (mode === "encode") {
        const result = encodeBase64(input);

        setOutput(result);
        setError("");
        return;
      }

      const normalizedInput = input.replace(/\s/g, "");

      if (!isValidBase64(normalizedInput)) {
        setError(
          "This doesn't look like valid Base64. Check the input and try again.",
        );
        setOutput("");
        return;
      }

      const result = decodeBase64(normalizedInput);

      setOutput(result);
      setError("");
    } catch {
      setOutput("");

      setError(
        mode === "decode"
          ? "Unable to decode this value. Make sure it is valid UTF-8 Base64."
          : "Unable to encode this text.",
      );
    }
  };

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  };

  const handleCopy = async () => {
  if (!output) return;

  try {
    await navigator.clipboard.writeText(output);

    setCopied(true);

    showToast("Result copied to clipboard.");

    window.setTimeout(() => {
      setCopied(false);
    }, 1600);
  } catch {
    showToast(
      "Could not copy the result.",
      "error",
    );
  }
};

  const handleSwap = () => {
    if (!output) return;

    const nextMode: Mode =
      mode === "encode" ? "decode" : "encode";

    setMode(nextMode);
    setInput(output);
    setOutput("");
    setError("");
    setCopied(false);
  };

  const handleSample = () => {
    if (mode === "encode") {
      setInput(SAMPLE_TEXT);
    } else {
      setInput(SAMPLE_BASE64);
    }

    setOutput("");
    setError("");
    setCopied(false);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <ToolHeader
        title="Base64 Encoder / Decoder"
        description="Encode text to Base64 or decode Base64 values directly in your browser. Unicode and UTF-8 text are supported."
      />

      {/* Mode selector */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => handleModeChange("encode")}
            className={`
              rounded-lg px-4 py-2 text-sm font-medium transition
              ${
                mode === "encode"
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }
            `}
          >
            Encode
          </button>

          <button
            type="button"
            onClick={() => handleModeChange("decode")}
            className={`
              rounded-lg px-4 py-2 text-sm font-medium transition
              ${
                mode === "decode"
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }
            `}
          >
            Decode
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSample}
            className="
              rounded-lg border border-slate-200
              bg-white px-3 py-2 text-xs
              font-medium text-slate-600
              transition hover:bg-slate-50
              dark:border-slate-800 dark:bg-slate-900
              dark:text-slate-300 dark:hover:bg-slate-800
            "
          >
            Load sample
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={!input && !output}
            className="
              inline-flex items-center gap-1.5
              rounded-lg border border-slate-200
              bg-white px-3 py-2 text-xs
              font-medium text-slate-600
              transition hover:bg-slate-50
              disabled:cursor-not-allowed disabled:opacity-40
              dark:border-slate-800 dark:bg-slate-900
              dark:text-slate-300 dark:hover:bg-slate-800
            "
          >
            <Trash2 size={13} />
            Clear
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Input */}
        <ToolPanel
          title={
            mode === "encode"
              ? "Text input"
              : "Base64 input"
          }
        >
          <div className="p-4">
            <textarea
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setOutput("");
                setError("");
                setCopied(false);
              }}
              spellCheck={false}
              placeholder={
                mode === "encode"
                  ? "Type or paste text here..."
                  : "Paste a Base64 value here..."
              }
              className="
                min-h-90 w-full resize-y
                rounded-xl border border-slate-200
                bg-slate-50 p-4 font-mono text-sm
                leading-6 text-slate-800 outline-none
                placeholder:text-slate-400
                focus:border-slate-400
                dark:border-slate-800 dark:bg-slate-950
                dark:text-slate-200
                dark:placeholder:text-slate-600
                dark:focus:border-slate-600
              "
            />

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                {input.length.toLocaleString()} characters
              </span>

              <span className="text-xs text-slate-400">
                UTF-8
              </span>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={handleProcess}
              disabled={!input.trim()}
              className="
                mt-4 w-full rounded-lg
                bg-slate-950 px-4 py-2.5
                text-sm font-medium text-white
                transition hover:bg-slate-800
                disabled:cursor-not-allowed disabled:opacity-40
                dark:bg-white dark:text-slate-950
                dark:hover:bg-slate-200
              "
            >
              {mode === "encode"
                ? "Encode to Base64"
                : "Decode Base64"}
            </button>
          </div>
        </ToolPanel>

        {/* Output */}
        <ToolPanel
          title={
            mode === "encode"
              ? "Base64 output"
              : "Decoded text"
          }
          action={
            output ? (
              <button
                type="button"
                onClick={handleCopy}
                className="
                  inline-flex items-center gap-2
                  rounded-lg border border-slate-200
                  bg-white px-3 py-2 text-xs
                  font-medium text-slate-600
                  transition hover:bg-slate-50
                  dark:border-slate-700
                  dark:bg-slate-900
                  dark:text-slate-300
                  dark:hover:bg-slate-800
                "
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    Copy
                  </>
                )}
              </button>
            ) : null
          }
        >
          <div className="p-4">
            {output ? (
              <>
                <textarea
                  value={output}
                  readOnly
                  spellCheck={false}
                  className="
                    min-h-90 w-full resize-y
                    rounded-xl border border-slate-200
                    bg-slate-50 p-4 font-mono
                    text-sm leading-6
                    text-slate-800 outline-none
                    dark:border-slate-800
                    dark:bg-slate-950
                    dark:text-slate-200
                  "
                />

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {output.length.toLocaleString()} characters
                  </span>

                  <button
                    type="button"
                    onClick={handleSwap}
                    className="
                      inline-flex items-center gap-1.5
                      text-xs font-medium
                      text-slate-500 transition
                      hover:text-slate-900
                      dark:text-slate-400
                      dark:hover:text-white
                    "
                  >
                    <ArrowDownUp size={13} />
                    Use as input
                  </button>
                </div>
              </>
            ) : (
              <div
                className="
                  flex min-h-90 flex-col
                  items-center justify-center
                  rounded-xl border border-dashed
                  border-slate-200 bg-slate-50
                  px-6 text-center
                  dark:border-slate-800
                  dark:bg-slate-950
                "
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm dark:bg-slate-900">
                  <Binary size={20} />
                </div>

                <h4 className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Nothing to show yet
                </h4>

                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
                  Enter your {mode === "encode" ? "text" : "Base64 value"}{" "}
                  and run the converter.
                </p>
              </div>
            )}
          </div>
        </ToolPanel>
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
          Processing happens entirely in your browser. No
          input or output is sent to a server.
        </p>
      </div>
    </div>
  );
}