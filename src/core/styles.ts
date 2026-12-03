export const LOADER_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Jersey+25&display=swap');

  :host {
    --litha-copper: #c87d4b;
    --litha-copper-light: #e3a878;
    --litha-dark: #141210;
    --litha-panel: #1e1b18;
    --litha-steel-1: #2b2d30;
    --litha-steel-2: #3b3e42;
    --litha-steel-3: #222427;
    --litha-font: 'Jersey 25', monospace, sans-serif;

    display: block;
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    font-family: var(--litha-font);
  }

  .overlay {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.45s ease, visibility 0.45s ease;
    pointer-events: none;
  }

  .overlay.is-visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .overlay.is-modal {
    background: rgba(10, 9, 8, 0.78);
    backdrop-filter: blur(6px);
    padding: 1rem;
  }

  .cabin-frame {
    position: relative;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: transparent;
  }

  .cabin-frame.no-transition .door,
  .cabin-frame.no-transition .header-lintel {
    transition: none !important;
  }

  .overlay.is-modal .cabin-frame {
    width: min(920px, 95vw);
    height: min(620px, 88vh);
    border-radius: 14px;
    border: 2px solid #3a3530;
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75);
  }

  /* Linteau supérieur */
  .header-lintel {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 54px;
    z-index: 30;
    background: linear-gradient(180deg, #161514 0%, #24211e 100%);
    border-bottom: 2px solid #0d0c0b;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55);
    transition: transform 0.5s ease, opacity 0.4s ease;
  }

  .cabin-frame.doors-open .header-lintel {
    transform: translateY(-100%);
    opacity: 0;
  }

  .status-display {
    background: #0b0a09;
    border: 1.5px solid #3c3630;
    border-radius: 6px;
    padding: 4px 18px;
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--litha-copper-light);
    font-size: 1.25rem;
    letter-spacing: 0.08em;
    box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.9);
  }

  .status-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--litha-copper);
    box-shadow: 0 0 8px var(--litha-copper);
    animation: pulseDot 1.2s infinite ease-in-out;
  }

  /* Portes gauche et droite */
  .doors-container {
    position: absolute;
    inset: 0;
    display: flex;
    z-index: 20;
  }

  .door {
    position: relative;
    width: 50%;
    height: 100%;
    background: linear-gradient(
      90deg,
      var(--litha-steel-3) 0%,
      var(--litha-steel-1) 18%,
      var(--litha-steel-2) 50%,
      var(--litha-steel-1) 82%,
      var(--litha-steel-3) 100%
    );
    transition: transform 0.85s cubic-bezier(0.65, 0, 0.35, 1);
    will-change: transform;
  }

  /* Texture acier brossé */
  .door::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: repeating-linear-gradient(
      0deg,
      rgba(255, 255, 255, 0.025) 0px,
      rgba(255, 255, 255, 0.025) 1px,
      transparent 1px,
      transparent 3px
    );
    pointer-events: none;
  }

  .door-left {
    border-right: 3px solid #0e0f10;
    transform: translateX(0%);
  }

  .door-right {
    border-left: 3px solid #0e0f10;
    transform: translateX(0%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cabin-frame.doors-open .door-left {
    transform: translateX(-100%);
  }

  .cabin-frame.doors-open .door-right {
    transform: translateX(100%);
  }

  /* Niche distributeur Litha Espresso encastrée dans la porte droite */
  .litha-dispenser {
    position: relative;
    width: clamp(230px, 28vw, 310px);
    background: linear-gradient(160deg, #1b1815 0%, #110f0d 100%);
    border: 3px solid #3b352f;
    border-radius: 14px;
    padding: 16px 16px 18px;
    box-shadow:
      inset 0 4px 16px rgba(0, 0, 0, 0.9),
      0 8px 24px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    z-index: 5;
  }

  .litha-brand-header {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #2e2924;
    padding-bottom: 8px;
  }

  .litha-logo {
    color: var(--litha-copper-light);
    font-size: 1.35rem;
    letter-spacing: 0.1em;
    line-height: 1;
  }

  .litha-sub {
    color: #9c8f82;
    font-size: 0.95rem;
    letter-spacing: 0.06em;
  }

  /* Baromètre style cockpit */
  .cockpit-gauge-wrapper {
    position: relative;
    width: 112px;
    height: 112px;
    background: #0b0a09;
    border-radius: 50%;
    border: 3px solid #49423b;
    box-shadow:
      inset 0 3px 10px rgba(0, 0, 0, 0.95),
      0 2px 6px rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .gauge-svg {
    width: 100%;
    height: 100%;
  }

  .gauge-needle {
    transform-origin: 60px 60px;
    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }

  /* Zone d'extraction et tasse */
  .extraction-bay {
    position: relative;
    width: 100%;
    height: 155px;
    background: radial-gradient(circle at 50% 25%, #2c251f 0%, #100e0c 85%);
    border: 2px solid #2d2823;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    overflow: hidden;
    padding-bottom: 10px;
  }

  .nozzle {
    position: absolute;
    top: 0;
    width: 34px;
    height: 18px;
    background: linear-gradient(90deg, #52565c, #8e949c, #494d52);
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
    z-index: 4;
  }

  .coffee-stream {
    position: absolute;
    top: 18px;
    width: 5px;
    height: 112px;
    background: linear-gradient(180deg, #7c4421 0%, #c87d4b 50%, #5e3014 100%);
    border-radius: 99px;
    opacity: 0;
    transform-origin: top center;
    transition: opacity 0.2s ease;
    z-index: 2;
  }

  .coffee-stream.is-flowing {
    opacity: 1;
    animation: streamWobble 0.45s infinite alternate ease-in-out;
  }

  .glass-cup {
    position: relative;
    width: 66px;
    height: 82px;
    border: 2.5px solid rgba(255, 255, 255, 0.55);
    border-top: 2px solid rgba(255, 255, 255, 0.75);
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    background: rgba(255, 255, 255, 0.06);
    overflow: hidden;
    z-index: 3;
    box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.12);
  }

  .coffee-liquid {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 0%;
    background: linear-gradient(180deg, #4b2510 0%, #261106 100%);
    transition: height 0.25s linear;
  }

  .coffee-crema {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 7px;
    background: linear-gradient(90deg, #c68346, #e5aa70, #b87338);
  }

  .drip-tray {
    width: 88%;
    height: 8px;
    margin-top: 4px;
    border-radius: 3px;
    background: repeating-linear-gradient(
      90deg,
      #6a6f75 0px,
      #6a6f75 6px,
      #1b1d1f 6px,
      #1b1d1f 10px
    );
  }

  .progress-caption {
    color: #d6c8b8;
    font-size: 1.15rem;
    letter-spacing: 0.06em;
    text-align: center;
  }

  @keyframes pulseDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.35; transform: scale(0.8); }
  }

  @keyframes streamWobble {
    0% { transform: scaleX(0.92); }
    100% { transform: scaleX(1.12); }
  }

  /* Accessibilité : réduction des animations */
  @media (prefers-reduced-motion: reduce) {
    .overlay,
    .header-lintel,
    .door,
    .gauge-needle,
    .coffee-liquid {
      transition-duration: 0.01ms !important;
    }
    .status-dot,
    .coffee-stream.is-flowing {
      animation: none !important;
    }
  }
`;