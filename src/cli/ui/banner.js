import { color } from "./colors.js";

export function showBanner(version) {
  console.log("");
  console.log(color("  H U M A N S T Y L E", "blue", "bold"));
  console.log(color("  HumanStyle CLI", "navy", "bold"));
  console.log(color("  Write like yourself. Just better.", "white"));
  console.log(color("  Portable AI Writing Assistant", "slate"));
  console.log(color(`  Version ${version}`, "slate"));
  console.log("");
}
