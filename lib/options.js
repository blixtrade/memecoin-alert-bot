// CLI option helpers shared by the entry points. Kept out of core.js because
// that file is shared word-for-word with the other Blix Trade tools.

/**
 * Read a numeric flag from already-parsed argv and fail fast on typos.
 *
 * `parseArgs` leaves a bare `--flag` as boolean `true`, and `Number("")` is 0,
 * so both are rejected here instead of silently becoming a usable value.
 * Returns `undefined` when the flag is absent so callers can apply a default.
 *
 * @param {object} args  parsed argv (see parseArgs in core.js)
 * @param {string} name  flag name without the leading `--`
 * @param {{ min?: number }} [opts]  smallest accepted value (default 0, so negatives are rejected)
 */
export function numberFlag(args, name, { min = 0 } = {}) {
  const raw = args[name];
  if (raw === undefined) return undefined;
  const valid = (typeof raw === "string" && raw.trim() !== "") || typeof raw === "number";
  const value = valid ? Number(raw) : NaN;
  if (!Number.isFinite(value) || value < min) {
    throw new Error(`--${name} must be a number, got ${JSON.stringify(raw)}`);
  }
  return value;
}

/**
 * Read a string flag from already-parsed argv and reject bare `--flag` or empty values.
 *
 * @param {object} args  parsed argv (see parseArgs in core.js)
 * @param {string} name  flag name without the leading `--`
 */
export function stringFlag(args, name) {
  const raw = args[name];
  if (raw === undefined) return undefined;
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new Error(`--${name} needs a value, for example --${name} "ai|agent"`);
  }
  return raw;
}

/**
 * Reject unknown `--flags` and stray positional arguments before connecting.
 *
 * @param {object} args  parsed argv from `parseArgs`
 * @param {Iterable<string>} known  valid flag names without leading `--`
 */
export function checkFlags(args, known) {
  const knownSet = new Set(known);
  for (const key of Object.keys(args)) {
    if (key === "_") continue;
    if (knownSet.has(key)) continue;
    if (key.startsWith("no-") && knownSet.has(key.slice(3))) continue;
    throw new Error(`unknown option --${key} (see --help)`);
  }
  if (Array.isArray(args._) && args._.length > 0) {
    throw new Error(`unexpected argument ${JSON.stringify(args._[0])} (see --help)`);
  }
}
