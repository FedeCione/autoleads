import { NextResponse, type NextRequest } from 'next/server';
import { LANGS, preferredLang } from '@/i18n/langs';

/** Sends paths without a language to /es or /en, by the browser's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split('/')[1];
  if ((LANGS as readonly string[]).includes(first)) return;
  const url = request.nextUrl.clone();
  const lang = preferredLang(request.headers.get('accept-language'));
  url.pathname = `/${lang}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything but Next's own files, the API and files with an extension.
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
