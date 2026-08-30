export function generateUuid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  throw new Error(
    "UUID generation is not supported by this browser.",
  );
}

export function generateUuids(quantity: number): string[] {
  if (quantity < 1 || quantity > 50) {
    throw new Error(
      "Quantity must be between 1 and 50.",
    );
  }

  return Array.from(
    { length: quantity },
    () => generateUuid(),
  );
}