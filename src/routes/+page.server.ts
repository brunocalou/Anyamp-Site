import { UPDATES_URL } from '#lib/site.ts';
import type { PageServerLoad } from './$types';

// The version the downloads serve, read when the site is built.
const FALLBACK_VERSION = '0.2.1';

export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const response = await fetch(`${UPDATES_URL}/latest.json`, { headers: { 'user-agent': 'anyamp-site' } });
		if (response.ok) {
			const manifest = (await response.json()) as { version?: string };
			if (manifest.version) return { version: manifest.version };
		}
	} catch {
		// Built offline or before the domain answers: the fallback.
	}
	return { version: FALLBACK_VERSION };
};
