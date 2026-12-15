'use client';
import { useEffect, useRef } from 'react';
import './togo-hero-anim.css';

type Lang = 'uz' | 'ru' | 'en';
type Mode = 'day' | 'night';
type Api = { destroy(): void };

/**
 * TOGO GROUP — hero animatsiyasi (bo‘sh devor → bosma → kran → LED → shahar).
 * div.scene ichidagi eski <svg className="sc"> o‘rniga qo‘yiladi.
 * lang berilmasa, <html lang> dan oladi.
 * mode berilmasa, sayt mavzusiga (html[data-theme]) ergashadi: dark → tun, light → kunduz.
 */
export default function HeroScene({ lang, mode }: { lang?: Lang; mode?: Mode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let api: Api | undefined;
    let cancelled = false;
    import('./togo-hero-anim.js').then(() => {
      const w = window as unknown as { TogoHeroAnim?: { mount(el: HTMLElement): Api } };
      if (!cancelled && ref.current && w.TogoHeroAnim) api = w.TogoHeroAnim.mount(ref.current);
    });
    return () => {
      cancelled = true;
      api?.destroy();
    };
  }, []);

  return <div ref={ref} className="togo-hero-anim tgha" data-lang={lang} data-mode={mode} />;
}
