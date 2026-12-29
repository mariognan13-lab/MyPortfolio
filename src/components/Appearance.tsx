import { useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';

const modes = { system: Monitor, light: Sun, dark: Moon };
const accents = ['blue', 'violet', 'mint', 'amber'];

export default function Appearance({ onOpen, paused, onToggleMotion }: {
  onOpen: () => void;
  paused: boolean;
  onToggleMotion: () => void;
}) {
  const { dataset } = document.documentElement;
  const [theme, setTheme] = useState(dataset.theme);
  const [accent, setAccent] = useState(dataset.accent);

  function choose(key: 'theme' | 'accent', value: string) {
    dataset[key] = value;
    if (key === 'theme') setTheme(value);
    else setAccent(value);
    try {
      localStorage.setItem(key, value);
    } catch { /* Keep the selection for this page when storage is blocked. */ }
  }

  return (
    <>
      <button className="icon appearance-toggle" popoverTarget="appearance" onClick={onOpen}
        aria-label="Appearance" title="Appearance"><Sun /><Moon /></button>
      <div id="appearance" popover="auto">
        <fieldset>
          <legend>Theme</legend>
          <div className="modes">
            {Object.entries(modes).map(([mode, Icon]) => (
              <label key={mode}>
                <input type="radio" name="theme" value={mode} checked={theme === mode}
                  onChange={() => choose('theme', mode)} />
                <Icon aria-hidden="true" /> {mode}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Accent color <span>{accent}</span></legend>
          <div className="swatches">
            {accents.map(color => (
              <label key={color} data-accent={color} title={color}>
                <input type="radio" name="accent" value={color} aria-label={color}
                  checked={accent === color} onChange={() => choose('accent', color)} />
                {accent === color && <Check aria-hidden="true" />}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="background-motion">
          Background motion
          <input type="checkbox" role="switch" checked={!paused} onChange={onToggleMotion} />
        </label>
      </div>
    </>
  );
}
