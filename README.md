# litha-coffee-component

Loader café pixel-art autonome (Web Component + React), responsive et accessible (`prefers-reduced-motion`).

## Installation

```bash
npm install litha-coffee-component
```

## Utilisation

### JavaScript

```js
import { lithaLoader } from 'litha-coffee-component'

lithaLoader.start({ label: '2026' })
lithaLoader.setProgress(50)
lithaLoader.stop()
```

Aussi disponible en global : `window.LithaCoffee.start()` / `window.LithaCoffee.stop()`.

### React

```tsx
import { LithaCoffeeComponent } from 'litha-coffee-component/react'

<LithaCoffeeComponent
  isLoading={loading}
  progress={progress}
  label="2026"
  modal={false}
  onComplete={() => setLoading(false)}
/>
```

## Personnalisation

Options : `label`, `progress` (`0`–`100` ou `null`), `modal`, `dismissible` (`Échap`), `muted` (couper les sons café/ascenseur).

Variables CSS :

```css
litha-coffee-component {
  --litha-green: #165c2e;
  --litha-sage: #9bc9ad;
  --litha-sun: #f2ee72;
  --litha-z-index: 9999;
  --litha-machine-scale: 1;
}
```
