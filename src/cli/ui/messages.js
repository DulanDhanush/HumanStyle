import { color } from "./colors.js";

export function success(message) {
  console.log(`${color("✓", "green", "bold")} ${message}`);
}

export function warning(message) {
  console.log(`${color("!", "yellow", "bold")} ${message}`);
}

export function error(message) {
  console.error(`${color("✕", "red", "bold")} ${message}`);
}

export function section(title) {
  console.log("");
  console.log(color(title.toUpperCase(), "blue", "bold"));
  console.log(color("─".repeat(title.length), "slate"));
}

export function label(name, value) {
  console.log(`${color(name.padEnd(13), "slate")}${color(value, "white")}`);
}
