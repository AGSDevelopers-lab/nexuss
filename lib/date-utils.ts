export const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTH_INDEX_MAP: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  sept: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/**
 * Returns local calendar date in YYYY-MM-DD format without UTC day shift.
 */
export function getLocalTodayIso(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/**
 * Normalizes flexible display/ISO/slash date strings into YYYY-MM-DD for date inputs.
 */
export function toIsoDateString(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "--" || trimmed === "Not specified" || trimmed === "Not scheduled") {
    return "";
  }

  const isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(trimmed);
  if (isoMatch) {
    return `${isoMatch[1]}-${pad2(Number(isoMatch[2]))}-${pad2(Number(isoMatch[3]))}`;
  }

  // Handles "05 Aug 2026" and Chrome en-GB "15 Sept 2026"
  const displayMatch = /^(\d{1,2})\s+([A-Za-z]{3,4})\s+(\d{4})$/.exec(trimmed);
  if (displayMatch) {
    const monthIndex = MONTH_INDEX_MAP[displayMatch[2].toLowerCase()];
    if (monthIndex !== undefined) {
      return `${displayMatch[3]}-${pad2(monthIndex + 1)}-${pad2(Number(displayMatch[1]))}`;
    }
  }

  // Handles DD/MM/YYYY from en-IN / en-GB locale formatting
  const slashMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  if (slashMatch) {
    return `${slashMatch[3]}-${pad2(Number(slashMatch[2]))}-${pad2(Number(slashMatch[1]))}`;
  }

  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return getLocalTodayIso(parsed);
  }

  return "";
}

/**
 * Formats ISO or display date values consistently as "DD MMM YYYY" (e.g. "15 Sep 2026").
 */
export function formatDisplayDate(value: string): string {
  const iso = toIsoDateString(value);
  if (!iso) {
    return value.trim();
  }

  const [yearStr, monthStr, dayStr] = iso.split("-");
  const monthIdx = Number(monthStr) - 1;
  const monthLabel = SHORT_MONTHS[monthIdx];
  if (!monthLabel) {
    return value.trim();
  }

  return `${dayStr} ${monthLabel} ${yearStr}`;
}

export function getLocalTodayDisplay(date: Date = new Date()): string {
  return formatDisplayDate(getLocalTodayIso(date));
}

export function parseFlexibleDateMs(value: string): number {
  const iso = toIsoDateString(value);
  if (iso) {
    return new Date(`${iso}T00:00:00`).getTime();
  }
  const fallback = new Date(value).getTime();
  return Number.isNaN(fallback) ? 0 : fallback;
}

/**
 * Converts 12-hour ("09:00 AM", "06:45 PM") or 24-hour ("18:45") times to strict "HH:mm".
 */
export function toTime24h(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "--") {
    return "";
  }

  const amPmMatch = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(trimmed);
  if (amPmMatch) {
    let hours = Number(amPmMatch[1]);
    const minutes = Number(amPmMatch[2]);
    const period = amPmMatch[3].toUpperCase();
    if (period === "PM" && hours < 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
      return `${pad2(hours)}:${pad2(minutes)}`;
    }
    return "";
  }

  const h24Match = /^(\d{1,2}):(\d{2})/.exec(trimmed);
  if (h24Match) {
    const hours = Number(h24Match[1]);
    const minutes = Number(h24Match[2]);
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
      return `${pad2(hours)}:${pad2(minutes)}`;
    }
  }

  return "";
}

/**
 * Formats 24-hour "HH:mm" into "hh:mm AM/PM" for attendance tables.
 */
export function formatTime12h(value: string): string {
  const h24 = toTime24h(value);
  if (!h24) {
    return value.trim() || "--";
  }

  const [hourStr, minStr] = h24.split(":");
  const hour24 = Number(hourStr);
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${pad2(hour12)}:${minStr} ${period}`;
}

/**
 * Parses "01h 30m" or numeric hour strings ("1.5") into clamped non-negative decimal hours.
 */
export function parseHoursDuration(value: string | number): number {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : 0;
  }

  const trimmed = value.trim();
  if (!trimmed || trimmed === "--") {
    return 0;
  }

  const hmMatch = /(\d+)h(?:\s*(\d+)m)?/i.exec(trimmed);
  if (hmMatch) {
    return Math.max(0, Number(hmMatch[1] ?? 0) + Number(hmMatch[2] ?? 0) / 60);
  }

  const numeric = Number(trimmed);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : 0;
}

export function formatHoursDuration(hoursValue: number): string {
  const clamped = Number.isFinite(hoursValue) && hoursValue > 0 ? hoursValue : 0;
  const totalMinutes = Math.round(clamped * 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${pad2(hours)}h ${pad2(minutes)}m`;
}
