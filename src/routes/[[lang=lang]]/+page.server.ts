import { localeOf } from '#lib/i18n/index.ts';
import { MESSAGES } from '#lib/i18n/messages.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => [{ lang: 'pt-br' }, { lang: 'es' }, { lang: 'zh' }];

export const load: PageServerLoad = ({ params }) => {
	const locale = localeOf(params.lang);
	return { tag: locale.tag, m: MESSAGES[locale.tag] };
};
