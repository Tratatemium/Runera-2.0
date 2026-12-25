import type { InputFieldConfig } from "@runera/shared";

import { toDateOnlyString } from "./general.utils";

/* ────────────────────────────── */
/* helpers                        */
/* ────────────────────────────── */

function normalizeFormValue(value: string | number | undefined): string {
  return value == null ? "" : String(value);
}

function clampNumber(value: string, min?: string, max?: string): string {
  if (value.trim() === "") return value;

  const num = Number(value);
  if (!Number.isFinite(num)) return value;

  const minNum = min !== undefined && min !== "" ? Number(min) : -Infinity;
  const maxNum = max !== undefined && max !== "" ? Number(max) : Infinity;

  return String(Math.min(Math.max(num, minNum), maxNum));
}

function normalizeDate(dateString: string) {
  const date = new Date(dateString);
  return date.toISOString().slice(0, 10);
}

// Formats a UTC timestamp as local "YYYY-MM-DDTHH:mm:ss" for datetime-local inputs
function toLocalDateTimeInput(dateString: string) {
  const date = new Date(dateString);
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
  return `${toDateOnlyString(date)}T${time}`;
}

function formatDuration(
  totalSeconds: number,
  format: "compact" | "human",
): string {
  totalSeconds = Math.round(totalSeconds);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (format === "compact") {
    const h = hours > 0 ? `${hours}:` : "";
    const m = hours > 0 ? String(minutes).padStart(2, "0") : String(minutes);

    return `${h}${m}:${String(seconds).padStart(2, "0")}`;
  }

  const parts = [];

  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);

  return parts.join(" ");
}

function formatDistance(m: number) {
  const km = m / 1000;
  return String(km.toFixed(2));
}

function formatPace(secPerKm: number) {
  const min = Math.trunc(secPerKm / 60);
  const sec = Math.trunc(secPerKm % 60);
  return `${min}:${sec < 10 ? `0${sec}` : sec}`;
}

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/^\w/, (char) => char.toUpperCase());
}

/* ────────────────────────────── */
/* normalizers                    */
/* ────────────────────────────── */

function normalizeString(value: string, _field: InputFieldConfig): string {
  return value.trim();
}

function normalizeNumber(
  value: string,
  field: InputFieldConfig,
): number | null {
  const trimmed = value.trim();
  if (trimmed === "") return null;
  const num = Number(
    clampNumber(trimmed, field.min?.toString(), field.max?.toString()),
  );
  return Number.isFinite(num) ? num : null;
}

function normalizeEmail(value: string, _field: InputFieldConfig): string {
  return value.trim().toLowerCase();
}

function normalizeLogin(value: string, _field: InputFieldConfig): string {
  return value.includes("@") ? value.trim().toLowerCase() : value.trim();
}

function normalizeLocalTime(value: string, _field: InputFieldConfig): string {
  const trimmed = value.trim();
  if (trimmed === "") return "";
  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toISOString();
}

function normalizeWeather(
  value: string,
  _field: InputFieldConfig,
): string | undefined {
  return value === "" ? undefined : value;
}

function normalizeRunType(
  value: string,
  _field: InputFieldConfig,
): string | undefined {
  return value === "" ? undefined : value;
}

export {
  normalizeFormValue,
  clampNumber,
  normalizeDate,
  toLocalDateTimeInput,
  formatDuration,
  formatDistance,
  formatPace,
  formatLabel,
  normalizeString,
  normalizeNumber,
  normalizeEmail,
  normalizeLogin,
  normalizeLocalTime,
  normalizeWeather,
  normalizeRunType,
};
