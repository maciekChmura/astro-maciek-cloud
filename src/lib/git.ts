import { execSync } from "node:child_process";

/** Short hash and date ("2026-12-21") of the last commit, read at build time. Both are empty outside a git checkout. */
export function lastCommit() {
  try {
    const [rev = "", date = ""] = execSync("git log -1 --format=%h,%cs", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim()
      .split(",");
    return { rev, date };
  } catch {
    return { rev: "", date: "" };
  }
}
