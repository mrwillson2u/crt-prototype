import { useState, useEffect } from "react";
import "@/App.css";

const TERMINAL_CONTENT = String.raw`       ╔╓╓▔▔╖╖
     ╔╔ ╽║║║╽║║║         ___      _ _         __    __ _ _ _
    ╢ ║║╜╽ ╽  ╽╖║       / __\___ | (_)_ __   / / /\ \ (_) | |___  ___  _ __
   ╢ ║╽         ╽      / /  / _ \| | | '_ \  \ \/  \/ / | | / __|/ _ \| '_ \
    ║╽  ▁▁   ▁▁  ║    / /__| (_) | | | | | |  \  /\  /| | | \__ \ (_) | | | |
  ╢╢║║▔(▗▁)◠(▗▁)║     \____/\___/|_|_|_| |_|   \/  \/ |_|_|_|___/\___/|_| |_|
  ║ ╽╜     ┚     ╽
   ╽     ◟__    ╽   ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
  ╜ ║╽ ╲  __◞       ┃       I build things that work in the real world        ┃
 _╽║╜_      ▕____   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
╱  ╜  ╲     ╱    ╲
       ▔▔▔▔▔

   Equal parts software, soldergng iron, and creative problem solving. Bridging
                          the gaps betwen bits and atoms.`;

const FOOTER_CONTENT = String.raw`                                         │
                                         ▼`;

function CRTScreen() {
  const [powerOn, setPowerOn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPowerOn(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="crt-monitor" data-testid="crt-monitor">
      {/* SVG clip-paths for barrel-curved screen shape */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {/* Barrel shape for the glass screen — edges bow outward, small rounded corners */}
          <clipPath id="crt-barrel" clipPathUnits="objectBoundingBox">
            <path d="M 0.02,0.04 Q 0.005,0.5 0.02,0.96 C 0.02,0.97 0.025,0.975 0.03,0.975 Q 0.5,0.998 0.97,0.975 C 0.975,0.975 0.98,0.97 0.98,0.96 Q 0.995,0.5 0.98,0.04 C 0.98,0.03 0.975,0.025 0.97,0.025 Q 0.5,0.002 0.03,0.025 C 0.025,0.025 0.02,0.03 0.02,0.04 Z" />
          </clipPath>
          {/* Slightly larger barrel for the bevel ring */}
          <clipPath id="crt-barrel-bevel" clipPathUnits="objectBoundingBox">
            <path d="M 0.01,0.02 Q 0.0,0.5 0.01,0.98 C 0.01,0.985 0.015,0.99 0.02,0.99 Q 0.5,1.0 0.98,0.99 C 0.985,0.99 0.99,0.985 0.99,0.98 Q 1.0,0.5 0.99,0.02 C 0.99,0.015 0.985,0.01 0.98,0.01 Q 0.5,0.0 0.02,0.01 C 0.015,0.01 0.01,0.015 0.01,0.02 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Physical monitor housing */}
      <div className="monitor-body" data-testid="monitor-body">
        {/* Dark bevel ring — sits behind the glass, barrel-clipped */}
        <div className="bezel-inner-bevel"></div>

        {/* The glass screen — barrel-clipped */}
        <div className={`crt-screen ${powerOn ? "powered-on" : "powered-off"}`} data-testid="crt-screen">
          {/* Scanline overlay */}
          <div className="scanlines" data-testid="scanlines"></div>

          {/* Vignette overlay */}
          <div className="vignette"></div>

          {/* Screen content */}
          <div className="terminal-content" data-testid="terminal-content">
            <pre className="terminal-text">{TERMINAL_CONTENT}</pre>

            <div className="terminal-spacer"></div>

            <pre className="terminal-text terminal-footer">{FOOTER_CONTENT}</pre>

            <div className="cursor-line">
              <span className="cursor-block" data-testid="cursor-block"></span>
            </div>
          </div>

          {/* Screen reflection / glare */}
          <div className="screen-reflection"></div>

          {/* RGB sub-pixel overlay */}
          <div className="rgb-overlay"></div>
        </div>

        {/* Power LED */}
        <div className="power-led" data-testid="power-led">
          <div className={`led-light ${powerOn ? "led-on" : ""}`}></div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return <CRTScreen />;
}

export default App;
