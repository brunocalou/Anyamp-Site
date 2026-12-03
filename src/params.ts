import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	// The languages besides English, which is at the site's root.
	lang: (param) => (['pt-br', 'es', 'zh'].includes(param) ? param : undefined)
});
