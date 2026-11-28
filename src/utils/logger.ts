/**
 * Unified Logging Utility for MoES Capacity Connect Platform
 * Provides level-filtered, scoped, and production-safe logging.
 * Keeps browser console clean and professional for executive demonstrations.
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'none';

const LOG_LEVEL_WEIGHTS: Record<LogLevel, number> = {
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
  none: 5
};

class Logger {
  private scope: string;

  constructor(scope: string = 'MoES Platform') {
    this.scope = scope;
  }

  /**
   * Determine whether the current environment allows this log level.
   * By default in production demo mode, suppresses 'debug' and 'info'.
   */
  private shouldLog(level: LogLevel): boolean {
    const isDev = Boolean((import.meta as any)?.env?.DEV);
    const forceDebug = typeof window !== 'undefined' && localStorage.getItem('moes_debug_logging') === 'true';

    // In demo/production, only warn and error are shown unless explicitly overridden
    const currentMinLevel: LogLevel = forceDebug ? 'debug' : isDev ? 'info' : 'warn';
    return LOG_LEVEL_WEIGHTS[level] >= LOG_LEVEL_WEIGHTS[currentMinLevel];
  }

  private formatPrefix(level: LogLevel): string {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    return `[${timestamp}] [${this.scope}] [${level.toUpperCase()}]:`;
  }

  debug(message: string, ...optionalParams: unknown[]): void {
    if (this.shouldLog('debug')) {
      console.debug(`%c${this.formatPrefix('debug')}`, 'color: #94a3b8; font-weight: bold;', message, ...optionalParams);
    }
  }

  info(message: string, ...optionalParams: unknown[]): void {
    if (this.shouldLog('info')) {
      console.info(`%c${this.formatPrefix('info')}`, 'color: #38bdf8; font-weight: bold;', message, ...optionalParams);
    }
  }

  warn(message: string, ...optionalParams: unknown[]): void {
    if (this.shouldLog('warn')) {
      console.warn(`%c${this.formatPrefix('warn')}`, 'color: #fbbf24; font-weight: bold;', message, ...optionalParams);
    }
  }

  error(message: string, ...optionalParams: unknown[]): void {
    if (this.shouldLog('error')) {
      console.error(`%c${this.formatPrefix('error')}`, 'color: #f87171; font-weight: bold;', message, ...optionalParams);
    }
  }

  /**
   * Create a child logger scoped to a specific component or module.
   */
  createScope(subScope: string): Logger {
    return new Logger(`${this.scope}:${subScope}`);
  }
}

export const logger = new Logger('MoES CapacityConnect');
export default logger;
