export const SITE_URL = 'https://anyamp.brunocalou.com';
export const UPDATES_URL = 'https://anyamp-updates.brunocalou.com';
export const GITHUB_URL = 'https://github.com/brunocalou/Anyamp';

/** The Stripe Payment Link for donations: empty until there is one. */
export const STRIPE_URL = '';

export const TITLE = 'Anyamp: all your music, every source, one player';
export const DESCRIPTION =
	'Anyamp is a free music player for macOS, Windows and Linux: your files, Spotify, YouTube, Apple Music, SoundCloud and live radio in one app, with classic Winamp skins, visualizers and a DJ deck.';

export type Platform = 'macos' | 'windows' | 'linux';

export interface Download {
	platform: Platform;
	name: string;
	detail: string;
	file: string;
	url: string;
}

export const DOWNLOADS: Download[] = [
	{
		platform: 'macos',
		name: 'macOS',
		detail: 'Apple silicon · macOS 14 or later',
		file: 'Anyamp-macos.dmg',
		url: `${UPDATES_URL}/downloads/Anyamp-macos.dmg`
	},
	{
		platform: 'windows',
		name: 'Windows',
		detail: '64-bit · Windows 10 (1809) or 11',
		file: 'Anyamp-windows-x86_64.zip',
		url: `${UPDATES_URL}/downloads/Anyamp-windows-x86_64.zip`
	},
	{
		platform: 'linux',
		name: 'Linux',
		detail: 'x86_64 · GTK 4.14+, e.g. Ubuntu 24.04',
		file: 'Anyamp-linux-x86_64.tar.gz',
		url: `${UPDATES_URL}/downloads/Anyamp-linux-x86_64.tar.gz`
	}
];

export interface Skin {
	id: string;
	name: string;
	kind: 'Classic' | 'Modern';
	file: string;
	/** The image file's size. */
	width: number;
	height: number;
	/** How wide it shows at most, in CSS pixels: the size the app draws it. */
	displayWidth: number;
	blurb: string;
}

export const SKINS: Skin[] = [
	{
		id: 'base-2.91',
		name: 'base-2.91',
		kind: 'Classic',
		file: 'base-2.91.wsz',
		width: 1100,
		height: 464,
		displayWidth: 550,
		blurb: 'The one that started it all: Winamp 2.91’s own look, pixel for pixel.'
	},
	{
		id: 'classified',
		name: 'Winamp5 Classified v5.5',
		kind: 'Classic',
		file: 'Winamp5_Classified_v5.5.wsz',
		width: 1100,
		height: 464,
		displayWidth: 550,
		blurb: 'Winamp 5’s brushed steel and blue glass, as a classic skin.'
	},
	{
		id: 'syrogenesis',
		name: 'Syrogenesis v5',
		kind: 'Classic',
		file: 'Syrogenesis_v5.wsz',
		width: 1100,
		height: 464,
		displayWidth: 550,
		blurb: 'A cockpit of cyan readouts and gunmetal, straight out of 2003.'
	},
	{
		id: 'headamp',
		name: 'HeadAmp',
		kind: 'Modern',
		file: 'HeadAMP.wal',
		width: 760,
		height: 394,
		displayWidth: 560,
		blurb: 'A modern skin shaped like a head, with speakers for ears and a video screen face.'
	},
	{
		id: 'vanhelsing',
		name: 'Van Helsing',
		kind: 'Modern',
		file: 'Van_Helsing.wal',
		width: 375,
		height: 372,
		displayWidth: 300,
		blurb: 'A spinning buzzsaw of a player, with its own transparent shape.'
	}
];

export const FAQ = [
	{
		id: 'free',
		q: 'Is Anyamp really free?',
		a: 'Yes. Every feature, on every platform, with no ads and no account. If you would like to support it, there is a donate button above, entirely optional.'
	},
	{
		id: 'spotify',
		q: 'Do I need Spotify Premium or an API key?',
		a: 'No key. On the desktop, sign in to Spotify inside Anyamp and play your library and playlists. A pasted Spotify, YouTube or SoundCloud link plays with no account at all.'
	},
	{
		id: 'skins',
		q: 'Which Winamp skins work?',
		a: 'Classic .wsz skins and modern .wal skins, with their shaped windows, equalizer and playlist editor. Drop the file on Anyamp, or install it from the Skins page.'
	},
	{
		id: 'warning',
		q: 'My system warns me when I first open it. Is it safe?',
		a: 'The app is not signed with a paid Apple or Microsoft certificate yet, so macOS and Windows ask once. On macOS, right-click Anyamp and choose Open. On Windows, choose More info, then Run anyway. Updates are signed and checked before they install.'
	},
	{
		id: 'updates',
		q: 'How do updates work?',
		a: 'Anyamp checks for a new version a little after it starts and every few hours. It asks before installing, or installs on its own if you choose. Settings has Check for updates too.'
	},
	{
		id: 'privacy',
		q: 'What does it know about me?',
		a: 'Nothing leaves your computer. Your library, playlists and settings stay on your machine, and your sign-ins live in your system’s secure store.'
	}
];

