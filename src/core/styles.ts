export const LOADER_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Jersey+25&family=Poppins:wght@500;600;700&display=swap');

  :host {
    --litha-green: #165c2e;
    --litha-green-deep: #0d3a1d;
    --litha-sage: #9bc9ad;
    --litha-botanical: #4b7e4e;
    --litha-ink: #000a0a;
    --litha-cream: #fef6ec;
    --litha-roast: #7d451d;
    --litha-crema: #c5831a;
    --litha-sun: #f2ee72;
    --litha-door-dark: #1b1d1f;
    --litha-door-mid: #313438;
    --litha-z-index: 9999;
    --litha-machine-scale: 1;
    --litha-font-display: 'Poppins', system-ui, sans-serif;
    --litha-font-pixel: 'Jersey 25', monospace, sans-serif;

    display: block;
    position: fixed;
    inset: 0;
    z-index: var(--litha-z-index);
    pointer-events: none;
    font-family: var(--litha-font-pixel);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  .overlay {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }

  .overlay.is-visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .overlay.is-modal {
    background: rgba(0, 10, 10, 0.78);
    backdrop-filter: blur(6px);
    padding: 1rem;
    transition: opacity 0.35s ease, visibility 0.35s ease;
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
    border-radius: 16px;
    border: 2px solid var(--litha-sage);
    box-shadow: 0 28px 70px rgba(0, 10, 10, 0.75);
  }

  .header-lintel {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 60px;
    z-index: 30;
    background:
      repeating-linear-gradient(
        90deg,
        rgba(255, 255, 255, 0.03) 0 4px,
        transparent 4px 8px
      ),
      linear-gradient(
        180deg,
        #222528 0 6px,
        #141816 6px 48px,
        #0c1f14 48px 54px,
        var(--litha-sage) 54px 57px,
        var(--litha-ink) 57px 60px
      );
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 5px 0 rgba(0, 0, 0, 0.55);
    image-rendering: pixelated;
    transition: transform 0.5s ease, opacity 0.4s ease;
  }

  .cabin-frame.doors-open .header-lintel {
    transform: translateY(-100%);
    opacity: 0;
  }

  .status-display {
    background-color: #050a07;
    background-image:
      linear-gradient(to right, rgba(155, 201, 173, 0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(155, 201, 173, 0.08) 1px, transparent 1px);
    background-size: 4px 4px;
    border: 3px solid var(--litha-botanical);
    border-radius: 0;
    padding: 7px 18px;
    min-width: 112px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--litha-sun);
    font-family: var(--litha-font-pixel);
    font-size: 1.5rem;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.14em;
    box-shadow:
      inset 3px 3px 0 #000000,
      inset -3px -3px 0 #142a1d,
      0 0 0 3px var(--litha-ink);
  }

  .js-status-text {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }

  .led-digit {
    width: 15px;
    height: 23px;
    display: block;
    color: var(--litha-cream);
    filter: drop-shadow(0 0 3px rgba(242, 238, 114, 0.4));
  }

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
      var(--litha-door-dark) 0%,
      #26282b 22%,
      var(--litha-door-mid) 50%,
      #26282b 78%,
      var(--litha-door-dark) 100%
    );
    transition: transform 0.85s cubic-bezier(0.65, 0, 0.35, 1);
    will-change: transform;
  }

  .door::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: repeating-linear-gradient(
      0deg,
      rgba(255, 255, 255, 0.025) 0px,
      rgba(255, 255, 255, 0.025) 1px,
      transparent 1px,
      transparent 4px
    );
    pointer-events: none;
  }

  .door::after {
    content: '';
    position: absolute;
    inset: 72px 24px 24px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    pointer-events: none;
  }

  .door-left {
    border-right: 3px solid var(--litha-ink);
    transform: translateX(0%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .door-right {
    border-left: 3px solid var(--litha-ink);
    transform: translateX(0%);
  }

  .cabin-frame.doors-open .door-left {
    transform: translateX(-100%);
  }

  .cabin-frame.doors-open .door-right {
    transform: translateX(100%);
  }

  .litha-machine {
    position: relative;
    width: clamp(260px, 31vw, 340px);
    display: flex;
    flex-direction: column;
    align-items: center;
    image-rendering: pixelated;
    filter: drop-shadow(8px 8px 0 rgba(0, 0, 0, 0.55));
    transform: scale(var(--litha-machine-scale));
    transform-origin: center center;
    z-index: 5;
  }

  .bean-hopper {
    position: relative;
    width: 62%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hopper-lid {
    width: 92%;
    height: 8px;
    background: linear-gradient(180deg, #4b5056 0 4px, #25282c 4px 100%);
    border: 3px solid #0b0c0d;
    border-bottom: 0;
  }

  .hopper-window {
    position: relative;
    width: 100%;
    height: 30px;
    background: linear-gradient(
      180deg,
      rgba(26, 22, 20, 0.92) 0%,
      rgba(36, 25, 18, 0.96) 55%,
      #1a100a 100%
    );
    border: 3px solid #0b0c0d;
    border-bottom: 0;
    overflow: hidden;
    box-sizing: border-box;
  }

  .hopper-glare {
    position: absolute;
    inset: 2px auto 2px 6px;
    width: 6px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.24) 0 45%,
      rgba(255, 255, 255, 0.08) 45% 100%
    );
    pointer-events: none;
    z-index: 4;
  }

  .coffee-bean {
    position: absolute;
    width: 14px;
    height: 10px;
    background: linear-gradient(
      135deg,
      #8b4e24 0 30%,
      #5c2d11 30% 72%,
      #361707 72% 100%
    );
    border: 2px solid #160903;
    clip-path: polygon(
      2px 0,
      calc(100% - 2px) 0,
      100% 2px,
      100% calc(100% - 2px),
      calc(100% - 2px) 100%,
      2px 100%,
      0 calc(100% - 2px),
      0 2px
    );
    box-sizing: border-box;
    z-index: 2;
  }

  .coffee-bean::after {
    content: '';
    position: absolute;
    left: 2px;
    right: 2px;
    top: 3px;
    height: 2px;
    background: #230f05;
  }

  .bean-1 { left: 4px; bottom: 0px; transform: rotate(-16deg); }
  .bean-2 { left: 19px; bottom: -1px; transform: rotate(12deg); }
  .bean-3 { left: 35px; bottom: 0px; transform: rotate(-8deg); }
  .bean-4 { left: 52px; bottom: -1px; transform: rotate(22deg); }
  .bean-5 { left: 68px; bottom: 0px; transform: rotate(-18deg); }
  .bean-6 { left: 85px; bottom: -1px; transform: rotate(14deg); }
  .bean-7 { left: 101px; bottom: 0px; transform: rotate(-10deg); }
  .bean-8 { left: 118px; bottom: -1px; transform: rotate(18deg); }
  .bean-9 { left: 134px; bottom: 0px; transform: rotate(-14deg); }

  .bean-fall-1 {
    left: 34%;
    top: 3px;
    transform: rotate(25deg);
    z-index: 1;
  }

  .bean-fall-2 {
    left: 60%;
    top: 5px;
    transform: rotate(-28deg);
    z-index: 1;
  }

  .litha-machine.is-extracting .bean-1,
  .litha-machine.is-extracting .bean-3,
  .litha-machine.is-extracting .bean-5,
  .litha-machine.is-extracting .bean-7,
  .litha-machine.is-extracting .bean-9 {
    animation: beanGrindA 0.36s steps(2, end) infinite;
  }

  .litha-machine.is-extracting .bean-2,
  .litha-machine.is-extracting .bean-4,
  .litha-machine.is-extracting .bean-6,
  .litha-machine.is-extracting .bean-8 {
    animation: beanGrindB 0.42s steps(2, end) infinite;
  }

  .litha-machine.is-extracting .bean-fall-1 {
    animation: beanDrop 0.9s steps(5, end) infinite;
  }

  .litha-machine.is-extracting .bean-fall-2 {
    animation: beanDrop 1.1s steps(5, end) -0.45s infinite;
  }

  .machine-body {
    position: relative;
    width: 88%;
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr) 48px;
    background: #111214;
    border: 3px solid #0b0c0d;
    border-bottom: 0;
    overflow: visible;
  }

  .wing {
    position: relative;
    margin-top: 8px;
    border-top: 3px solid #96948c;
  }

  .wing-left {
    background: linear-gradient(
      90deg,
      #42413c 0 28%,
      #6a6862 28% 64%,
      #84827a 64% 84%,
      #54534d 84% 100%
    );
    border-right: 3px solid #0b0c0d;
  }

  .wing-right {
    background: linear-gradient(
      90deg,
      #54534d 0 20%,
      #84827a 20% 44%,
      #686660 44% 76%,
      #3e3d38 76% 100%
    );
    border-left: 3px solid #0b0c0d;
    display: flex;
    justify-content: center;
  }

  .milk-frother {
    position: relative;
    margin-top: 42px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .frother-body {
    width: 22px;
    height: 58px;
    background: linear-gradient(
      90deg,
      #4c5055 0 20%,
      #eef2f5 20% 45%,
      #8b9198 45% 68%,
      #d8dde2 68% 84%,
      #34373b 84% 100%
    );
    border: 3px solid #0b0c0d;
    box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.45);
  }

  .frother-dial {
    position: absolute;
    top: 34px;
    left: -8px;
    width: 20px;
    height: 20px;
    background: linear-gradient(135deg, #ffffff 0 50%, #b9c0c7 50% 100%);
    border: 3px solid #0b0c0d;
    clip-path: polygon(
      4px 0,
      calc(100% - 4px) 0,
      100% 4px,
      100% calc(100% - 4px),
      calc(100% - 4px) 100%,
      4px 100%,
      0 calc(100% - 4px),
      0 4px
    );
  }

  .frother-tip {
    width: 14px;
    height: 16px;
    background: linear-gradient(
      90deg,
      #4a4e53 0 28%,
      #e6ebef 28% 58%,
      #6a7077 58% 82%,
      #2d3034 82% 100%
    );
    border: 3px solid #0b0c0d;
    border-top: 0;
  }

  .frother-steam {
    position: absolute;
    top: 74px;
    left: 50%;
    width: 24px;
    height: 36px;
    transform: translateX(-50%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.25s steps(3, end);
  }

  .litha-machine.is-steaming .frother-steam {
    opacity: 1;
  }

  .frother-puff {
    position: absolute;
    left: 50%;
    top: 0;
    width: 4px;
    height: 4px;
    background: rgba(254, 246, 236, 0.72);
    box-shadow:
      4px 4px 0 rgba(254, 246, 236, 0.48),
      -4px 8px 0 rgba(254, 246, 236, 0.35);
    opacity: 0;
  }

  .litha-machine.is-steaming .frother-puff.p1 {
    animation: frotherPuff 1.3s steps(6, end) infinite;
  }

  .litha-machine.is-steaming .frother-puff.p2 {
    animation: frotherPuff 1.3s steps(6, end) -0.45s infinite;
  }

  .litha-machine.is-steaming .frother-puff.p3 {
    animation: frotherPuff 1.3s steps(6, end) -0.9s infinite;
  }

  .center-column {
    position: relative;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: linear-gradient(
      90deg,
      #595853 0 18%,
      #7c7a73 18% 42%,
      #8b8982 42% 62%,
      #72706a 62% 84%,
      #51504b 84% 100%
    );
    padding: 6px 8px 0;
    border-top: 3px solid #a2a098;
  }

  .tft-bezel {
    width: 100%;
    min-width: 0;
    background: #17191b;
    border: 3px solid #0b0c0d;
    padding: 5px;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: 14px minmax(0, 1fr) 14px;
    align-items: center;
    gap: 5px;
    box-shadow: inset 0 2px 0 #2e3135;
  }

  .tft-buttons {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: center;
  }

  .tft-btn {
    width: 10px;
    height: 12px;
    background: #282b2e;
    border: 2px solid #0b0c0d;
    position: relative;
  }

  .tft-btn::after {
    content: '';
    position: absolute;
    inset: 3px 2px;
    background: var(--litha-sage);
  }

  .tft-screen {
    min-width: 0;
    width: 100%;
    background: #060908;
    border: 2px solid #2d3133;
    padding: 4px 4px 3px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    overflow: hidden;
  }

  .tft-gauge {
    width: 58px;
    height: 58px;
  }

  .gauge-svg {
    width: 100%;
    height: 100%;
    display: block;
    shape-rendering: crispEdges;
  }

  .gauge-needle {
    transform-origin: 60px 60px;
  }

  .progress-caption {
    width: 100%;
    color: var(--litha-sage);
    font-family: var(--litha-font-pixel);
    font-size: 0.72rem;
    letter-spacing: 0.05em;
    text-align: center;
    line-height: 1.1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .spout-head {
    position: relative;
    z-index: 5;
    width: 68px;
    padding: 8px 0 6px;
    margin-top: 6px;
    background: linear-gradient(
      90deg,
      #4f4e49 0 20%,
      #7c7a73 20% 52%,
      #8b8982 52% 76%,
      #5b5a54 76% 100%
    );
    border: 3px solid #0b0c0d;
    box-shadow: 0 4px 0 rgba(0, 0, 0, 0.45);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .brand-badge {
    width: 34px;
    height: 34px;
    background: linear-gradient(180deg, #1e733b 0 45%, var(--litha-green) 45% 100%);
    border: 3px solid #dfe4e8;
    clip-path: polygon(
      7px 0,
      calc(100% - 7px) 0,
      100% 7px,
      100% calc(100% - 7px),
      calc(100% - 7px) 100%,
      7px 100%,
      0 calc(100% - 7px),
      0 7px
    );
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .brand-badge-text {
    color: #ffffff;
    font-family: var(--litha-font-pixel);
    font-size: 0.85rem;
    letter-spacing: 0.04em;
    text-transform: lowercase;
    line-height: 1;
  }

  .model-code {
    color: #141618;
    font-family: var(--litha-font-pixel);
    font-size: 0.68rem;
    letter-spacing: 0.1em;
  }

  .extraction-bay {
    position: relative;
    width: calc(100% + 16px);
    height: 124px;
    margin-top: -3px;
    background: linear-gradient(180deg, #090a0b 0 40%, #141618 40% 85%, #090a0b 85% 100%);
    border-top: 3px solid #0b0c0d;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    overflow: hidden;
    padding-bottom: 2px;
  }

  .dual-nozzles {
    position: absolute;
    top: 0;
    display: flex;
    align-items: flex-start;
    gap: 2px;
    z-index: 4;
  }

  .chrome-nozzle {
    width: 16px;
    height: 30px;
    background: linear-gradient(
      90deg,
      #4f5358 0 22%,
      #f2f5f8 22% 48%,
      #848a91 48% 72%,
      #dce1e6 72% 86%,
      #34373a 86% 100%
    );
    border: 3px solid #0b0c0d;
    border-top: 0;
  }

  .nozzle-bridge {
    width: 12px;
    height: 12px;
    margin-top: 6px;
    background: linear-gradient(180deg, #dce1e6 0 50%, #6d7278 50% 100%);
    border-block: 2px solid #0b0c0d;
  }

  .coffee-streams {
    position: absolute;
    top: 30px;
    width: 58px;
    height: 82px;
    display: flex;
    justify-content: space-between;
    padding-inline: 11px;
    box-sizing: border-box;
    pointer-events: none;
    z-index: 2;
  }

  .stream-jet {
    position: relative;
    width: 4px;
    height: 100%;
    background-image: repeating-linear-gradient(
      180deg,
      transparent 0 8px,
      #f2d097 8px 10px,
      #c47429 10px 15px,
      #7c3610 15px 18px,
      transparent 18px 28px,
      #d89140 28px 31px,
      #8c4516 31px 36px,
      transparent 36px 44px
    );
    background-size: 4px 44px;
    background-repeat: repeat-y;
    transform-origin: top center;
    transform: scaleY(0);
    opacity: 0;
    transition: transform 0.55s steps(11, end), opacity 0.15s steps(2, end);
  }

  .coffee-streams.is-flowing .stream-jet {
    transform: scaleY(1);
    opacity: 1;
    animation: coffeeFall 0.65s steps(11, end) infinite;
  }

  .coffee-streams.is-flowing .stream-jet:nth-child(2) {
    animation-delay: -0.32s;
  }

  .steam-layer {
    position: absolute;
    inset: 22px 0 46px;
    pointer-events: none;
    z-index: 4;
    opacity: 0;
    transition: opacity 0.35s steps(4, end);
  }

  .litha-machine.is-steaming .steam-layer {
    opacity: 1;
  }

  .steam-wisp {
    position: absolute;
    bottom: 0;
    width: 4px;
    height: 4px;
    background: rgba(254, 246, 236, 0.8);
    box-shadow:
      0 -4px 0 rgba(254, 246, 236, 0.65),
      4px -8px 0 rgba(254, 246, 236, 0.55),
      4px -12px 0 rgba(254, 246, 236, 0.4),
      0 -16px 0 rgba(254, 246, 236, 0.25);
    opacity: 0;
  }

  .steam-wisp-1 { left: calc(50% - 36px); }
  .steam-wisp-2 { left: calc(50% - 26px); }
  .steam-wisp-3 { left: calc(50% - 16px); }
  .steam-wisp-4 { left: calc(50% + 14px); }
  .steam-wisp-5 { left: calc(50% + 24px); }
  .steam-wisp-6 { left: calc(50% + 34px); }

  .litha-machine.is-steaming .steam-wisp-1 {
    animation: steamRiseLeft 1.9s steps(8, end) infinite;
  }
  .litha-machine.is-steaming .steam-wisp-2 {
    animation: steamRiseRight 2.1s steps(8, end) -0.7s infinite;
  }
  .litha-machine.is-steaming .steam-wisp-3 {
    animation: steamRiseLeft 1.7s steps(8, end) -1.2s infinite;
  }
  .litha-machine.is-steaming .steam-wisp-4 {
    animation: steamRiseRight 1.85s steps(8, end) -0.35s infinite;
  }
  .litha-machine.is-steaming .steam-wisp-5 {
    animation: steamRiseLeft 2.05s steps(8, end) -1.05s infinite;
  }
  .litha-machine.is-steaming .steam-wisp-6 {
    animation: steamRiseRight 1.75s steps(8, end) -1.5s infinite;
  }

  .cups-row {
    position: relative;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 8px;
    z-index: 3;
  }

  .glass-cup {
    position: relative;
    width: 48px;
    height: 58px;
    border: 3px solid rgba(255, 255, 255, 0.55);
    border-top: 2px solid rgba(255, 255, 255, 0.8);
    border-bottom: 5px solid rgba(220, 228, 234, 0.65);
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.16) 0 22%,
      rgba(255, 255, 255, 0.03) 22% 78%,
      rgba(255, 255, 255, 0.1) 78% 100%
    );
    clip-path: polygon(
      0 0,
      100% 0,
      100% calc(100% - 4px),
      calc(100% - 4px) calc(100% - 4px),
      calc(100% - 4px) 100%,
      4px 100%,
      4px calc(100% - 4px),
      0 calc(100% - 4px)
    );
    overflow: hidden;
  }

  .coffee-liquid {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 0px;
    background: linear-gradient(
      180deg,
      #b25116 0 28%,
      #632308 28% 66%,
      #260c04 66% 100%
    );
  }

  .coffee-crema {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 10px;
    background: linear-gradient(
      180deg,
      #f8e1b8 0 2px,
      #ecc07d 2px 5px,
      #cf8438 5px 8px,
      #964514 8px 10px
    );
    overflow: hidden;
  }

  .crema-bubble {
    position: absolute;
    width: 3px;
    height: 3px;
    background: #fff5df;
    opacity: 0;
  }

  .crema-bubble.b1 { left: 8px; top: 3px; }
  .crema-bubble.b2 { left: 22px; top: 2px; }
  .crema-bubble.b3 { left: 33px; top: 4px; }

  .litha-machine.is-extracting .crema-bubble.b1 {
    animation: cremaPop 0.9s steps(3, end) infinite;
  }
  .litha-machine.is-extracting .crema-bubble.b2 {
    animation: cremaPop 1.1s steps(3, end) -0.35s infinite;
  }
  .litha-machine.is-extracting .crema-bubble.b3 {
    animation: cremaPop 0.85s steps(3, end) -0.6s infinite;
  }

  .coffee-splash {
    position: absolute;
    top: -6px;
    left: 50%;
    width: 22px;
    height: 8px;
    transform: translateX(-50%);
    pointer-events: none;
  }

  .splash-drop {
    position: absolute;
    bottom: 0;
    width: 3px;
    height: 3px;
    background: #f2d097;
    opacity: 0;
  }

  .splash-drop.d1 { left: 2px; }
  .splash-drop.d2 { left: 9px; background: #d69447; }
  .splash-drop.d3 { left: 16px; }

  .litha-machine.is-extracting .splash-drop.d1 {
    animation: splashHopLeft 0.55s steps(3, end) infinite;
  }
  .litha-machine.is-extracting .splash-drop.d2 {
    animation: splashHopUp 0.48s steps(3, end) -0.2s infinite;
  }
  .litha-machine.is-extracting .splash-drop.d3 {
    animation: splashHopRight 0.58s steps(3, end) -0.35s infinite;
  }

  .drip-plate {
    position: relative;
    width: 100%;
    height: 20px;
    background: linear-gradient(
      90deg,
      #aeb4ba 0 14%,
      #f5f7f9 14% 30%,
      #c6ccd2 30% 56%,
      #ffffff 56% 72%,
      #969ca3 72% 88%,
      #60656b 88% 100%
    );
    border: 3px solid #0b0c0d;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 6;
  }

  .drip-grill {
    width: 72%;
    height: 8px;
    background: repeating-linear-gradient(
      90deg,
      #16181a 0 4px,
      #3d4045 4px 7px
    );
    border: 2px solid #0b0c0d;
  }

  .machine-base {
    width: 96%;
    height: 36px;
    background: linear-gradient(
      180deg,
      #272a2d 0 8px,
      #17191b 8px 26px,
      #0e0f11 26px 100%
    );
    border: 3px solid #0b0c0d;
    border-top: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  .base-recess {
    width: 58%;
    height: 10px;
    background: #08090a;
    border-top: 2px solid #2b2e32;
  }

  @keyframes coffeeFall {
    from { background-position-y: 0px; }
    to { background-position-y: 44px; }
  }

  @keyframes steamRiseLeft {
    0% {
      transform: translate(0, 6px);
      opacity: 0;
    }
    20% {
      transform: translate(-2px, -4px);
      opacity: 0.78;
    }
    55% {
      transform: translate(2px, -18px);
      opacity: 0.58;
    }
    85% {
      transform: translate(-3px, -30px);
      opacity: 0.25;
    }
    100% {
      transform: translate(-2px, -38px);
      opacity: 0;
    }
  }

  @keyframes steamRiseRight {
    0% {
      transform: translate(0, 6px);
      opacity: 0;
    }
    20% {
      transform: translate(2px, -4px);
      opacity: 0.75;
    }
    55% {
      transform: translate(-2px, -18px);
      opacity: 0.55;
    }
    85% {
      transform: translate(3px, -30px);
      opacity: 0.22;
    }
    100% {
      transform: translate(2px, -38px);
      opacity: 0;
    }
  }

  @keyframes frotherPuff {
    0% {
      transform: translate(-2px, 0);
      opacity: 0;
    }
    25% {
      transform: translate(-4px, 6px);
      opacity: 0.75;
    }
    70% {
      transform: translate(2px, 16px);
      opacity: 0.35;
    }
    100% {
      transform: translate(4px, 24px);
      opacity: 0;
    }
  }

  @keyframes cremaPop {
    0% {
      transform: translateY(3px) scale(0.7);
      opacity: 0;
    }
    40% {
      transform: translateY(0) scale(1);
      opacity: 0.95;
    }
    80% {
      transform: translateY(-1px) scale(1.1);
      opacity: 0.5;
    }
    100% {
      transform: translateY(-2px) scale(0.5);
      opacity: 0;
    }
  }

  @keyframes splashHopLeft {
    0% {
      transform: translate(2px, 2px);
      opacity: 0;
    }
    40% {
      transform: translate(-3px, -4px);
      opacity: 0.9;
    }
    100% {
      transform: translate(-6px, 2px);
      opacity: 0;
    }
  }

  @keyframes splashHopRight {
    0% {
      transform: translate(-2px, 2px);
      opacity: 0;
    }
    40% {
      transform: translate(3px, -4px);
      opacity: 0.9;
    }
    100% {
      transform: translate(6px, 2px);
      opacity: 0;
    }
  }

  @keyframes splashHopUp {
    0% {
      transform: translateY(2px);
      opacity: 0;
    }
    45% {
      transform: translateY(-5px);
      opacity: 0.95;
    }
    100% {
      transform: translateY(1px);
      opacity: 0;
    }
  }

  @keyframes beanGrindA {
    0% {
      transform: translateY(0) rotate(-14deg);
    }
    50% {
      transform: translateY(2px) rotate(-10deg);
    }
    100% {
      transform: translateY(0) rotate(-14deg);
    }
  }

  @keyframes beanGrindB {
    0% {
      transform: translateY(1px) rotate(14deg);
    }
    50% {
      transform: translateY(-1px) rotate(18deg);
    }
    100% {
      transform: translateY(1px) rotate(14deg);
    }
  }

  @keyframes beanDrop {
    0% {
      transform: translateY(-6px) rotate(15deg);
      opacity: 0;
    }
    25% {
      transform: translateY(2px) rotate(24deg);
      opacity: 1;
    }
    80% {
      transform: translateY(14px) rotate(36deg);
      opacity: 1;
    }
    100% {
      transform: translateY(20px) rotate(45deg);
      opacity: 0;
    }
  }

  @media (max-width: 720px) {
    .header-lintel {
      height: 52px;
    }

    .status-display {
      padding: 5px 14px;
      min-width: 96px;
      font-size: 1.25rem;
    }

    .led-digit {
      width: 12px;
      height: 19px;
    }

    .litha-machine {
      transform: scale(calc(var(--litha-machine-scale) * 0.78));
    }

    .door::after {
      inset: 60px 12px 14px;
    }
  }

  @media (max-width: 520px) {
    .door-left {
      justify-content: center;
    }

    .litha-machine {
      transform: scale(calc(var(--litha-machine-scale) * 0.58));
    }
  }

  @media (max-height: 560px) {
    .header-lintel {
      height: 46px;
    }

    .litha-machine {
      transform: scale(calc(var(--litha-machine-scale) * 0.72));
    }
  }

  @media (max-width: 520px) and (max-height: 560px) {
    .litha-machine {
      transform: scale(calc(var(--litha-machine-scale) * 0.52));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .overlay,
    .header-lintel,
    .door,
    .gauge-needle,
    .coffee-liquid,
    .stream-jet,
    .steam-layer,
    .frother-steam {
      transition: none !important;
    }
    .coffee-streams.is-flowing .stream-jet,
    .litha-machine .coffee-bean,
    .litha-machine .steam-wisp,
    .litha-machine .frother-puff,
    .litha-machine .crema-bubble,
    .litha-machine .splash-drop {
      animation: none !important;
    }
    .litha-machine .steam-layer,
    .litha-machine .frother-steam {
      display: none !important;
    }
  }
`;
