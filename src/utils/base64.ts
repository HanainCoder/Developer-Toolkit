function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = "";

  const chunkSize = 0x8000;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(
      i,
      Math.min(i + chunkSize, bytes.length),
    );

    binary += String.fromCharCode(...chunk);
  }

  return btoa(binary);
}

function base64ToUint8Array(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

export function encodeBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);

  return uint8ArrayToBase64(bytes);
}

export function decodeBase64(input: string): string {
  const bytes = base64ToUint8Array(input);

  return new TextDecoder("utf-8", {
    fatal: true,
  }).decode(bytes);
}

export function isValidBase64(input: string): boolean {
  const normalized = input.replace(/\s/g, "");

  if (!normalized) {
    return false;
  }

  if (normalized.length % 4 !== 0) {
    return false;
  }

  return /^[A-Za-z0-9+/]*={0,2}$/.test(normalized);
}