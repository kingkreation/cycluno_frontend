/* eslint-disable no-console */
const isDev = !!(import.meta as any).env?.DEV;

export const log = (...args: unknown[]) => {
  if (isDev) console.log(...args);
};

export const debug = (...args: unknown[]) => {
  if (isDev) console.debug(...args);
};

export const info = (...args: unknown[]) => {
  if (isDev) console.info(...args);
};

export const warn = (...args: unknown[]) => {
  console.warn(...args);
};

export const error = (...args: unknown[]) => {
  console.error(...args);
};

export default { log, debug, info, warn, error };
