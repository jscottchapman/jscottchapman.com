type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void;

/** Record a visitor action in Google Analytics. Never pass personal details. */
export function track(name: string, params: Record<string, string> = {}) {
  (window as Window & { gtag?: Gtag }).gtag?.('event', name, params);
}
