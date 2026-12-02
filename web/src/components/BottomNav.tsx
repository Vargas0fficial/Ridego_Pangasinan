'use client';

import type { ComponentType } from 'react';

export type NavItem<T extends string> = { id: T; label: string; icon: ComponentType<{ size?: number; strokeWidth?: number }>; badge?: number };

export function BottomNav<T extends string>({ items, active, onChange }: { items: NavItem<T>[]; active: T; onChange: (id: T) => void }) {
  return (
    <nav
      className="z-[900] flex-none border-t border-line bg-surface"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Main navigation"
    >
      <ul className="mx-auto flex max-w-xl">
        {items.map(({ id, label, icon: Icon, badge }) => {
          const on = id === active;
          return (
            <li key={id} className="flex-1">
              <button
                onClick={() => onChange(id)}
                aria-current={on ? 'page' : undefined}
                className={`relative flex min-h-[60px] w-full flex-col items-center justify-center gap-1 text-[11px] font-bold transition ${
                  on ? 'text-primary' : 'text-muted'
                }`}
              >
                <span key={on ? 'on' : 'off'} className={`grid h-7 w-12 place-items-center rounded-full ${on ? 'rg-nav-on bg-primary-soft' : ''}`}>
                  <Icon size={21} strokeWidth={on ? 2.5 : 2} />
                </span>
                {label}
                {!!badge && (
                  <span key={badge} className="rg-pop absolute right-[24%] top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-amber px-1 text-[10px] font-extrabold text-black">
                    {badge}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}