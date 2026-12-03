import { getContext, setContext } from 'svelte';
import type { Messages } from './en.ts';

export type { Messages };

export interface Locale {
	/** The language's tag, as in <html lang> and hreflang. */
	tag: string;
	/** Its path segment: '' for English, at the site's root. */
	path: string;
	/** Its name, in itself. */
	label: string;
	/** Open Graph's locale. */
	og: string;
}

export const LOCALES: Locale[] = [
	{ tag: 'en', path: '', label: 'English', og: 'en_US' },
	{ tag: 'pt-BR', path: 'pt-br', label: 'Português (Brasil)', og: 'pt_BR' },
	{ tag: 'es', path: 'es', label: 'Español', og: 'es_ES' },
	{ tag: 'zh-Hans', path: 'zh', label: '简体中文', og: 'zh_CN' }
];

export const localeOf = (path: string | undefined): Locale =>
	LOCALES.find((l) => l.path === (path ?? '')) ?? LOCALES[0];

/** The locale's page: '/', '/pt-br', ... */
export const href = (locale: Locale) => (locale.path ? `/${locale.path}` : '/');

/** `text` with each `{name}` replaced by `values.name`. */
export function format(text: string, values: Record<string, string>): string {
	return text.replace(/\{(\w+)\}/g, (whole, name: string) => values[name] ?? whole);
}

interface I18n {
	m: Messages;
	locale: Locale;
}

const KEY = Symbol('i18n');

export const setI18n = (i18n: I18n) => setContext(KEY, i18n);
export const useI18n = () => getContext<I18n>(KEY);
