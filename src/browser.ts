import { LithaCoffeeComponent } from './index';

if (typeof window !== 'undefined') {
  const win = window as unknown as {
    LithaCoffeeComponent: typeof LithaCoffeeComponent;
    LithaCoffee: typeof LithaCoffeeComponent;
    lithaLoader: typeof LithaCoffeeComponent;
  };
  win.LithaCoffeeComponent = LithaCoffeeComponent;
  win.LithaCoffee = LithaCoffeeComponent;
  win.lithaLoader = LithaCoffeeComponent;
}
