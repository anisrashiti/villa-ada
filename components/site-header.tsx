'use client';

import { Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { StayRequestLink } from '@/components/stay-request';
import { chapterTargets } from '@/src/config/chapters';
import { property } from '@/src/config/property';
import {
  localePaths,
  type Dictionary,
  type Locale,
} from '@/src/i18n/dictionaries';

function Brand({ copy, onClick }: { copy: Dictionary; onClick?: () => void }) {
  return (
    <a
      href="#top"
      className="brand-link"
      aria-label={copy.accessibility.brandHome}
      onClick={onClick}
    >
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-name">Villa Ada</span>
    </a>
  );
}

function LanguageSwitcher({
  locale,
  label,
  onClick,
}: {
  locale: Locale;
  label: string;
  onClick?: () => void;
}) {
  return (
    <fieldset className="language-switcher">
      <legend className="sr-only">{label}</legend>
      {(['sq', 'en'] as const).map((item) => (
        <Link
          key={item}
          href={localePaths[item]}
          hrefLang={item}
          lang={item}
          className={locale === item ? 'is-active' : undefined}
          aria-current={locale === item ? 'page' : undefined}
          onClick={onClick}
        >
          {item === 'sq' ? 'AL' : 'EN'}
        </Link>
      ))}
    </fieldset>
  );
}

export function SiteHeader({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  /** Chapter chosen from the menu; focus moves to its heading once the menu closes. */
  const destination = useRef<string | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1100px)');
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!open || !node) {
      node?.close();
      return;
    }
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="site-header">
        <Brand copy={copy} />
        <p className="header-clock" aria-hidden="true">
          {copy.day.chapters.map((chapter, index) => (
            <span key={chapter.time} data-for={chapterTargets[index].phase}>
              <time>{chapter.time}</time> {chapter.name}
            </span>
          ))}
        </p>
        <div className="header-actions">
          <LanguageSwitcher
            locale={locale}
            label={copy.accessibility.languageSwitcher}
          />
          <StayRequestLink className="header-stay" />
          <button
            ref={trigger}
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={copy.accessibility.openMenu}
            onClick={() => setOpen(true)}
          >
            <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog
        id="mobile-menu"
        ref={dialog}
        className="mobile-menu"
        aria-label={copy.accessibility.navigationMenu}
        onCancel={close}
        onClose={() => {
          setOpen(false);
          const target = destination.current;
          destination.current = null;
          const heading = target
            ? document
                .getElementById(target)
                ?.querySelector<HTMLElement>('h2, h3')
            : null;
          if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
          } else trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="mobile-menu-top">
          <Brand copy={copy} onClick={close} />
          <button
            className="menu-button"
            type="button"
            onClick={close}
            aria-label={copy.accessibility.closeMenu}
          >
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <p className="mobile-menu-title">{copy.day.rail}</p>
        <nav aria-label={copy.accessibility.mobileNavigation}>
          <ol>
            {chapterTargets.map(({ id }, index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => {
                    destination.current = id;
                    close();
                  }}
                >
                  <time>{copy.day.chapters[index].time}</time>
                  <span>{copy.day.chapters[index].topic}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu-contact">
          <StayRequestLink onOpen={close} />
          <a
            className="button button-outline"
            href={property.contact.phoneHref}
          >
            <Phone size={18} strokeWidth={1.6} aria-hidden="true" />
            {copy.day.call}
          </a>
        </div>
        <div className="mobile-menu-bottom">
          <LanguageSwitcher
            locale={locale}
            label={copy.accessibility.languageSwitcher}
            onClick={close}
          />
          <a
            className="text-link"
            href="#gallery"
            onClick={() => {
              destination.current = 'gallery';
              close();
            }}
          >
            {copy.gallery.label}
          </a>
        </div>
      </dialog>
    </>
  );
}
