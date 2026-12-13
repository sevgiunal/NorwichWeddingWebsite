import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function createSecureToken() {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error("Secure random token generation is unavailable in this browser.");
  }
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(36));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
