export interface DevBrowserRunner {
  setConfig(config: unknown): void;
  canOpen(): Promise<boolean>;
  openBrowser(): Promise<void>;
  closeBrowser(): Promise<void>;
}

export function createDevBrowserRunner(config: unknown): DevBrowserRunner;
