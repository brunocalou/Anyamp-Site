// The site's data: addresses, downloads and skins. Its words are in i18n/.
export const SITE_URL = 'https://anyamp.brunocalou.com';
export const UPDATES_URL = 'https://anyamp-updates.brunocalou.com';
export const GITHUB_URL = 'https://github.com/brunocalou/Anyamp';

/** The Stripe Payment Link for donations. Empty shows "Donations open soon" instead. */
export const STRIPE_URL = 'https://buy.stripe.com/dRm8wO4SAa8ocRe4heawo01';

export type Platform = 'macos' | 'windows' | 'linux';

export interface Download {
	platform: Platform;
	name: string;
	file: string;
	url: string;
}

export const DOWNLOADS: Download[] = [
	{
		platform: 'macos',
		name: 'macOS',
		file: 'Anyamp-macos.dmg',
		url: `${UPDATES_URL}/downloads/Anyamp-macos.dmg`
	},
	{
		platform: 'windows',
		name: 'Windows',
		file: 'Anyamp-windows-x86_64.zip',
		url: `${UPDATES_URL}/downloads/Anyamp-windows-x86_64.zip`
	},
	{
		platform: 'linux',
		name: 'Linux',
		file: 'Anyamp-linux-x86_64.tar.gz',
		url: `${UPDATES_URL}/downloads/Anyamp-linux-x86_64.tar.gz`
	}
];

export interface Skin {
	id: 'base-2.91' | 'classified' | 'syrogenesis' | 'headamp' | 'vanhelsing';
	name: string;
	kind: 'classic' | 'modern';
	file: string;
	/** The image file's size. */
	width: number;
	height: number;
	/** How wide it shows at most, in CSS pixels: the size the app draws it. */
	displayWidth: number;
}

export const SKINS: Skin[] = [
	{ id: 'base-2.91', name: 'base-2.91', kind: 'classic', file: 'base-2.91.wsz', width: 1100, height: 464, displayWidth: 550 },
	{
		id: 'classified',
		name: 'Winamp5 Classified v5.5',
		kind: 'classic',
		file: 'Winamp5_Classified_v5.5.wsz',
		width: 1100,
		height: 464,
		displayWidth: 550
	},
	{
		id: 'syrogenesis',
		name: 'Syrogenesis v5',
		kind: 'classic',
		file: 'Syrogenesis_v5.wsz',
		width: 1100,
		height: 464,
		displayWidth: 550
	},
	{ id: 'headamp', name: 'HeadAmp', kind: 'modern', file: 'HeadAMP.wal', width: 760, height: 394, displayWidth: 560 },
	{ id: 'vanhelsing', name: 'Van Helsing', kind: 'modern', file: 'Van_Helsing.wal', width: 375, height: 372, displayWidth: 300 }
];
