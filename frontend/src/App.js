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
      {/* Physical monitor housing */}
      <div className="monitor-body" data-testid="monitor-body">
        {/* Curved inner bezel edge */}
        <div className="bezel-inner-curve"></div>

        {/* The glass screen */}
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
