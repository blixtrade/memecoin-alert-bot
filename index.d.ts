export declare const FEED_URL: string;
export declare function quickCheck(mint: string): Promise<Record<string, unknown>>;
export declare function passesCheck(check: Record<string, unknown>, options?: { maxTop10?: number | null }): boolean;
export declare function createCopyFilter(windowMs?: number, now?: () => number): (item: Record<string, unknown>) => boolean;
export declare function esc(value: unknown): string;
export declare function formatAlert(alert: Record<string, unknown>, site?: string): string;
export declare function createNotifier(options: {
  telegramToken?: string;
  telegramChat?: string;
  discordWebhook?: string;
  gapMs?: number;
  log?: (...args: unknown[]) => void;
}): { send: (alert: Record<string, unknown>) => Promise<void>; [key: string]: unknown };
export declare function numberFlag(args: Record<string, unknown>, name: string, options?: { min?: number }): number | undefined;
export declare function stringFlag(args: Record<string, unknown>, name: string): string | undefined;
export declare function checkFlags(args: Record<string, unknown>, known: Iterable<string>): void;
export declare function parseLaunch(msg: Record<string, unknown>): Record<string, unknown> | null;
export declare function parseMigration(msg: Record<string, unknown>): Record<string, unknown> | null;
export declare function connect(options?: Record<string, unknown>): { close: () => void; [key: string]: unknown };
