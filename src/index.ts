import {
  LithaCoffeeComponentElement,
  type LithaCoffeeOptions,
} from './core/LithaCoffeeComponent';

export { LithaCoffeeComponentElement };
export type { LithaCoffeeOptions };

const TAG_NAME = 'litha-coffee-component';

if (typeof window !== 'undefined' && !customElements.get(TAG_NAME)) {
  customElements.define(TAG_NAME, LithaCoffeeComponentElement);
}

export class LithaCoffeeController {
  private instance: LithaCoffeeComponentElement | null = null;

  private ensureInstance(): LithaCoffeeComponentElement {
    if (!this.instance || !this.instance.isConnected) {
      let existing = document.querySelector(TAG_NAME) as LithaCoffeeComponentElement | null;
      if (!existing) {
        existing = document.createElement(TAG_NAME) as LithaCoffeeComponentElement;
        document.body.appendChild(existing);
      }
      this.instance = existing;
    }
    return this.instance;
  }

  public get isLoading(): boolean {
    if (!this.instance || !this.instance.isConnected) {
      const existing =
        typeof document !== 'undefined'
          ? (document.querySelector(TAG_NAME) as LithaCoffeeComponentElement | null)
          : null;
      return existing ? existing.isLoading : false;
    }
    return this.instance.isLoading;
  }

  public start(options?: LithaCoffeeOptions): void {
    this.ensureInstance().start(options);
  }

  public setProgress(progress: number | null): void {
    this.ensureInstance().setProgress(progress);
  }

  public get muted(): boolean {
    return this.ensureInstance().muted;
  }

  public setMuted(muted: boolean): void {
    this.ensureInstance().setMuted(muted);
  }

  public setLabel(label: string): void {
    this.ensureInstance().setLabel(label);
  }

  public stop(): void {
    this.ensureInstance().stop();
  }

  public toggle(options?: LithaCoffeeOptions): void {
    this.ensureInstance().toggle(options);
  }

  public async wrap<T>(
    task: Promise<T> | (() => Promise<T>),
    options?: LithaCoffeeOptions,
  ): Promise<T> {
    this.start(options);
    try {
      return await (typeof task === 'function' ? task() : task);
    } finally {
      this.stop();
    }
  }
}

export const LithaCoffeeComponent = new LithaCoffeeController();
export const lithaLoader = LithaCoffeeComponent;

declare global {
  interface Window {
    LithaCoffee?: LithaCoffeeController;
    lithaLoader?: LithaCoffeeController;
  }
}

if (typeof window !== 'undefined') {
  window.LithaCoffee = LithaCoffeeComponent;
  window.lithaLoader = LithaCoffeeComponent;
}
