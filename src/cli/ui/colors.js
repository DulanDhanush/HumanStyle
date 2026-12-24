const forceColor = process.env.FORCE_COLOR;
const noColor = process.env.NO_COLOR !== undefined;

function detectColorSupport() {
  // Explicitly disabled colour support takes priority.
  if (noColor || forceColor === "0") {
    return false;
  }

  // Allow users to force colour output.
  if (forceColor !== undefined) {
    return true;
  }

  // Avoid ANSI colours in terminals that explicitly don't support them.
  if (process.env.TERM === "dumb") {
    return false;
  }

  // Automatically detect interactive terminal support.
  return Boolean(process.stdout.isTTY);
}

const supportsColor = detectColorSupport();

const codes = {
  blue: "\x1b[38;2;37;99;235m",
  navy: "\x1b[38;2;16;24;40m",
  white: "\x1b[97m",
  slate: "\x1b[38;2;148;163;184m",
  green: "\x1b[38;2;34;197;94m",
  yellow: "\x1b[38;2;250;204;21m",
  red: "\x1b[38;2;248;113;113m",
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
};

export function color(text, ...styles) {
  const value = String(text);

  if (!supportsColor) {
    return value;
  }

  const prefix = styles
    .map((style) => codes[style])
    .filter(Boolean)
    .join("");

  if (!prefix) {
    return value;
  }

  return `${prefix}${value}${codes.reset}`;
}

export function isColorSupported() {
  return supportsColor;
}
