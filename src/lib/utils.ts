import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const pad = (n: number) => n.toString().padStart(2, "0");

/** 2024.07.22 */
export function monoDate(date: Date) {
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
}

/** 2024.07 */
export function monoMonth(date: Date) {
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}`;
}

/** 2019.08 — CURRENT, or 2017.01 — 2019.08 */
export function monoRange(start: Date, end?: Date | string) {
  const to = end === undefined ? "" : typeof end === "string" ? end.toUpperCase() : monoMonth(end);
  return to ? `${monoMonth(start)} — ${to}` : monoMonth(start);
}

export function readingTime(html: string) {
  const textOnly = html.replace(/<[^>]+>/g, "");
  const wordCount = textOnly.split(/\s+/).length;
  const readingTimeMinutes = ((wordCount / 200) + 1).toFixed();
  return `${readingTimeMinutes} min read`;
}

/** P-01, P-02, … numbered from the oldest project. */
export function projectCodes(projects: { id: string; data: { date: Date } }[]) {
  const oldestFirst = [...projects].sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf());
  return new Map(oldestFirst.map((p, i) => [p.id, `P-${pad(i + 1)}`]));
}
