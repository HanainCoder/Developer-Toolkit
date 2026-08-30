export interface JsonResult {
  success: boolean;
  value?: string;
  error?: string;
}

export type JsonAction = "format" | "minify";

export function processJson(
  input: string,
  action: JsonAction,
  indentation: number,
): JsonResult {
  if (!input.trim()) {
    return {
      success: false,
      error: "Please enter some JSON first.",
    };
  }

  try {
    const parsed = JSON.parse(input);

    const value =
      action === "format"
        ? JSON.stringify(parsed, null, indentation)
        : JSON.stringify(parsed);

    return {
      success: true,
      value,
    };
  } catch (error) {
    if (error instanceof SyntaxError) {
      return {
        success: false,
        error: getJsonErrorMessage(error),
      };
    }

    return {
      success: false,
      error: "Unable to process this JSON.",
    };
  }
}

function getJsonErrorMessage(error: SyntaxError): string {
  const message = error.message;

  const positionMatch = message.match(
    /position\s+(\d+)/i,
  );

  if (positionMatch) {
    const position = Number(positionMatch[1]);

    return `Invalid JSON near character ${position}. Check for missing commas, quotes, brackets, or other syntax errors.`;
  }

  return "Invalid JSON. Check your syntax and try again.";
}