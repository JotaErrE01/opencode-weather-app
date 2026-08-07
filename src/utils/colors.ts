const RESET = "\x1b[0m";
const CYAN = "\x1b[36m";
const YELLOW = "\x1b[33m";
const GREEN = "\x1b[32m";
const RED = "\x1b[31m";

export const cyan = (s: string) => `${CYAN}${s}${RESET}`;
export const yellow = (s: string) => `${YELLOW}${s}${RESET}`;
export const green = (s: string) => `${GREEN}${s}${RESET}`;
export const red = (s: string) => `${RED}${s}${RESET}`;
