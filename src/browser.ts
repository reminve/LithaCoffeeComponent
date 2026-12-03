import { LithaCoffeeComponent } from './index';

if (typeof window !== 'undefined') {
  (window as unknown as { LithaCoffeeComponent: typeof LithaCoffeeComponent }).LithaCoffeeComponent =
    LithaCoffeeComponent;
}