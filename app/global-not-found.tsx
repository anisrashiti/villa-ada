import type { Metadata } from 'next';
import { dictionaries, localePaths } from '@/src/i18n/dictionaries';
import './globals.css';

export const metadata: Metadata = {
  // Next.js already marks 404 responses noindex.
  title: '404 | Villa Ada',
  icons: { icon: '/favicon.ico' },
};

/** Unmatched addresses in either language: one page, Albanian first, English beneath. */
export default function GlobalNotFound() {
  const { sq, en } = dictionaries;
  return (
    <html lang="sq">
      <body>
        <main className="not-found">
          <a
            className="not-found-mark"
            href={localePaths.sq}
            aria-label={sq.accessibility.brandHome}
          >
            <span className="brand-mark" aria-hidden="true" />
          </a>
          <p className="not-found-code">404</p>
          <div className="not-found-copy">
            <h1>{sq.notFound.title}</h1>
            <p>{sq.notFound.body}</p>
            <a className="button" href={localePaths.sq}>
              {sq.notFound.home}
            </a>
          </div>
          <div className="not-found-copy not-found-copy-en" lang="en">
            <h2>{en.notFound.title}</h2>
            <p>{en.notFound.body}</p>
            <a className="text-link" href={localePaths.en}>
              {en.notFound.home}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
