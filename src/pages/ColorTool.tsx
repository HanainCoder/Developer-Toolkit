import {
  Check,
  Copy,
  Pipette,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";

import ToolHeader from "../components/common/ToolHeader";
import ToolPanel from "../components/common/ToolPanel";
import { useGlobalToast } from "../components/common/ToastProvider";
import {
  getColorValues,
  hslToRgb,
  isValidHex,
  rgbToHex,
  rgbToHsl,
  type HSL,
  type RGB,
} from "../utils/color";

const DEFAULT_COLOR = "#6366F1";

export default function ColorTool() {
  const { showToast } = useGlobalToast();
  const [hex, setHex] = useState(DEFAULT_COLOR);

  const [rgb, setRgb] = useState<RGB>({
    r: 99,
    g: 102,
    b: 241,
  });

  const [hsl, setHsl] = useState<HSL>({
    h: 239,
    s: 84,
    l: 67,
  });

  const [error, setError] = useState("");

  const [copied, setCopied] = useState("");

  useEffect(() => {
    const values = getColorValues(DEFAULT_COLOR);

    setHex(values.hex);
    setRgb(values.rgb);
    setHsl(values.hsl);
  }, []);

  const updateFromRgb = (nextRgb: RGB) => {
    const nextHex = rgbToHex(nextRgb);
    const nextHsl = rgbToHsl(nextRgb);

    setRgb(nextRgb);
    setHex(nextHex);
    setHsl(nextHsl);
    setError("");
  };

  const updateFromHsl = (nextHsl: HSL) => {
    const nextRgb = hslToRgb(nextHsl);
    const nextHex = rgbToHex(nextRgb);

    setHsl(nextHsl);
    setRgb(nextRgb);
    setHex(nextHex);
    setError("");
  };

  const handleHexChange = (
    value: string,
  ) => {
    setHex(value.toUpperCase());

    if (!isValidHex(value)) {
      setError(
        "Enter a valid HEX color such as #6366F1.",
      );
      return;
    }

    const values = getColorValues(value);

    setHex(values.hex);
    setRgb(values.rgb);
    setHsl(values.hsl);
    setError("");
  };

  const handleColorPickerChange = (
    value: string,
  ) => {
    const values = getColorValues(value);

    setHex(values.hex);
    setRgb(values.rgb);
    setHsl(values.hsl);
    setError("");
  };

  const handleCopy = async (
  value: string,
  type: string,
) => {
  try {
    await navigator.clipboard.writeText(value);

    setCopied(type);

    const label =
      type === "hex"
        ? "HEX"
        : type === "rgb"
          ? "RGB"
          : type === "hsl"
            ? "HSL"
            : "Color values";

    showToast(`${label} copied to clipboard.`);

    window.setTimeout(() => {
      setCopied("");
    }, 1600);
  } catch {
    showToast(
      "Could not copy the value.",
      "error",
    );
  }
};

  const handleCopyAll = async () => {
    const values = [
      `HEX: ${hex}`,
      `RGB: rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      `HSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    ].join("\n");

    await handleCopy(values, "all");
  };

  const handleReset = () => {
    const values = getColorValues(DEFAULT_COLOR);

    setHex(values.hex);
    setRgb(values.rgb);
    setHsl(values.hsl);
    setError("");
    setCopied("");
  };

  const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

  const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  return (
    <div className="mx-auto max-w-6xl">
      <ToolHeader
        title="Color Converter"
        description="Convert between HEX, RGB and HSL values with a live preview. All calculations happen locally in your browser."
      />

      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />

          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Live conversion
          </span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="
            inline-flex items-center gap-2
            rounded-lg border border-slate-200
            bg-white px-3 py-2 text-xs
            font-medium text-slate-600
            transition hover:bg-slate-50
            dark:border-slate-800
            dark:bg-slate-900
            dark:text-slate-300
            dark:hover:bg-slate-800
          "
        >
          <RotateCcw size={13} />
          Reset
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        {/* Preview */}
        <ToolPanel
          title="Color preview"
          action={
            <button
              type="button"
              onClick={handleCopyAll}
              className="
                inline-flex items-center gap-2
                text-xs font-medium
                text-slate-500 transition
                hover:text-slate-900
                dark:text-slate-400
                dark:hover:text-white
              "
            >
              {copied === "all" ? (
                <>
                  <Check size={13} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={13} />
                  Copy all
                </>
              )}
            </button>
          }
        >
          <div className="p-4">
            <div
              className="relative flex min-h-65 items-end overflow-hidden rounded-xl border border-slate-200 p-5 dark:border-slate-800"
              style={{
                backgroundColor: isValidHex(hex)
                  ? hex
                  : "#94a3b8",
              }}
            >
              <div className="w-full rounded-xl bg-black/20 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-white/70">
                      Current color
                    </p>

                    <p className="mt-1 font-mono text-lg font-semibold text-white">
                      {isValidHex(hex)
                        ? hex
                        : "Invalid"}
                    </p>
                  </div>

                  <label
                    htmlFor="color-picker"
                    className="
                      flex h-10 w-10 cursor-pointer
                      items-center justify-center
                      rounded-lg bg-white/15
                      text-white transition
                      hover:bg-white/25
                    "
                    title="Choose color"
                  >
                    <Pipette size={18} />

                    <input
                      id="color-picker"
                      type="color"
                      value={
                        isValidHex(hex)
                          ? hex
                          : DEFAULT_COLOR
                      }
                      onChange={(event) =>
                        handleColorPickerChange(
                          event.target.value,
                        )
                      }
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  HEX
                </p>

                <p className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300">
                  {hex}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  RGB
                </p>

                <p className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300">
                  {rgbString}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  HSL
                </p>

                <p className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300">
                  {hslString}
                </p>
              </div>
            </div>
          </div>
        </ToolPanel>

        {/* Controls */}
        <div className="space-y-5">
          {/* HEX */}
          <ToolPanel
            title="HEX"
            action={
              <button
                type="button"
                onClick={() =>
                  handleCopy(hex, "hex")
                }
                className="
                  inline-flex items-center gap-2
                  text-xs font-medium
                  text-slate-500 transition
                  hover:text-slate-900
                  dark:text-slate-400
                  dark:hover:text-white
                "
              >
                {copied === "hex" ? (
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
            }
          >
            <div className="p-4">
              <div className="flex gap-3">
                <div
                  className="h-11 w-11 shrink-0 rounded-lg border border-slate-200 dark:border-slate-700"
                  style={{
                    backgroundColor: isValidHex(hex)
                      ? hex
                      : "#94a3b8",
                  }}
                />

                <input
                  type="text"
                  value={hex}
                  onChange={(event) =>
                    handleHexChange(
                      event.target.value,
                    )
                  }
                  placeholder="#6366F1"
                  spellCheck={false}
                  className="
                    h-11 min-w-0 flex-1 rounded-lg
                    border border-slate-200
                    bg-slate-50 px-3 font-mono
                    text-sm text-slate-800
                    uppercase outline-none
                    focus:border-slate-400
                    dark:border-slate-700
                    dark:bg-slate-950
                    dark:text-white
                    dark:focus:border-slate-600
                  "
                />
              </div>

              {error && (
                <p className="mt-3 text-xs text-red-500">
                  {error}
                </p>
              )}
            </div>
          </ToolPanel>

          {/* RGB */}
          <ToolPanel
            title="RGB"
            action={
              <button
                type="button"
                onClick={() =>
                  handleCopy(rgbString, "rgb")
                }
                className="
                  inline-flex items-center gap-2
                  text-xs font-medium
                  text-slate-500 transition
                  hover:text-slate-900
                  dark:text-slate-400
                  dark:hover:text-white
                "
              >
                {copied === "rgb" ? (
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
            }
          >
            <div className="grid gap-3 p-4 sm:grid-cols-3">
              <ColorInput
                label="R"
                value={rgb.r}
                min={0}
                max={255}
                onChange={(value) =>
                  updateFromRgb({
                    ...rgb,
                    r: value,
                  })
                }
              />

              <ColorInput
                label="G"
                value={rgb.g}
                min={0}
                max={255}
                onChange={(value) =>
                  updateFromRgb({
                    ...rgb,
                    g: value,
                  })
                }
              />

              <ColorInput
                label="B"
                value={rgb.b}
                min={0}
                max={255}
                onChange={(value) =>
                  updateFromRgb({
                    ...rgb,
                    b: value,
                  })
                }
              />
            </div>
          </ToolPanel>

          {/* HSL */}
          <ToolPanel
            title="HSL"
            action={
              <button
                type="button"
                onClick={() =>
                  handleCopy(hslString, "hsl")
                }
                className="
                  inline-flex items-center gap-2
                  text-xs font-medium
                  text-slate-500 transition
                  hover:text-slate-900
                  dark:text-slate-400
                  dark:hover:text-white
                "
              >
                {copied === "hsl" ? (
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
            }
          >
            <div className="grid gap-3 p-4 sm:grid-cols-3">
              <ColorInput
                label="H"
                value={hsl.h}
                min={0}
                max={360}
                suffix="°"
                onChange={(value) =>
                  updateFromHsl({
                    ...hsl,
                    h: value,
                  })
                }
              />

              <ColorInput
                label="S"
                value={hsl.s}
                min={0}
                max={100}
                suffix="%"
                onChange={(value) =>
                  updateFromHsl({
                    ...hsl,
                    s: value,
                  })
                }
              />

              <ColorInput
                label="L"
                value={hsl.l}
                min={0}
                max={100}
                suffix="%"
                onChange={(value) =>
                  updateFromHsl({
                    ...hsl,
                    l: value,
                  })
                }
              />
            </div>
          </ToolPanel>
        </div>
      </div>
    </div>
  );
}

interface ColorInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (value: number) => void;
}

function ColorInput({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: ColorInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </span>

      <div className="relative">
        <input
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(event) => {
            const nextValue = Number(
              event.target.value,
            );

            if (Number.isNaN(nextValue)) return;

            onChange(
              Math.min(
                max,
                Math.max(min, nextValue),
              ),
            );
          }}
          className="
            h-11 w-full rounded-lg
            border border-slate-200
            bg-slate-50 px-3
            pr-8 font-mono text-sm
            text-slate-800 outline-none
            focus:border-slate-400
            dark:border-slate-700
            dark:bg-slate-950
            dark:text-white
            dark:focus:border-slate-600
          "
        />

        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}