'use client';

import { useLayoutEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { applyTheme, saveTheme, watchTheme, type Theme } from '@/lib/theme';

const MENU_ID = 'theme-menu';

const options: { theme: Theme; label: string }[] = [
  { theme: 'light', label: 'Light' },
  { theme: 'dark', label: 'Dark' },
  { theme: 'system', label: 'System' },
];

/**
 * The sun and moon button with its three-option menu. The menu is a native
 * popover: the browser opens it, closes it on Escape or an outside click, and
 * returns focus to the button.
 */
export function ThemeToggle() {
  useLayoutEffect(() => {
    // The script in <head> has already set the theme. This repeats it because
    // React's development remount resets the classes on <html>.
    applyTheme();
    return watchTheme();
  }, []);

  return (
    <>
      <Button variant="outline" size="icon" popoverTarget={MENU_ID}>
        <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </Button>
      <div
        id={MENU_ID}
        popover="auto"
        role="group"
        aria-label="Theme"
        // Sits under the button, which the layout fixes at top-4 right-4.
        className="fixed inset-auto top-13 right-4 m-0 min-w-32 origin-top-right rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 transition-[opacity,scale] duration-100 motion-reduce:transition-none starting:open:scale-95 starting:open:opacity-0"
      >
        {options.map(({ theme, label }) => (
          <button
            key={theme}
            type="button"
            popoverTarget={MENU_ID}
            popoverTargetAction="hide"
            onClick={() => saveTheme(theme)}
            className="flex w-full cursor-default items-center rounded-md px-1.5 py-1 text-sm outline-hidden select-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground"
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
