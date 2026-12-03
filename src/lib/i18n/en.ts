// Every text of the site, in English. The other languages (pt-BR.ts, es.ts, zh.ts) have the same
// shape; `{name}` placeholders are filled in by format().
export const en = {
	meta: {
		title: 'Anyamp: all your music, every source, one player',
		description:
			'Anyamp is a free music player for macOS, Windows and Linux: your files, Spotify, YouTube, Apple Music, SoundCloud and live radio in one app, with classic Winamp skins, visualizers and a DJ deck.',
		ogAlt: 'Anyamp’s radio map, with the words: All your music. Every source. One player.'
	},
	nav: {
		skip: 'Skip to content',
		home: 'Anyamp, home',
		features: 'Features',
		skins: 'Skins',
		pricing: 'Pricing',
		faq: 'FAQ',
		download: 'Download',
		language: 'Language'
	},
	download: {
		forPlatform: 'Download for {name}',
		generic: 'Download Anyamp',
		other: 'Other platforms',
		choose: 'Choose a platform',
		free: 'Free',
		everywhere: 'macOS, Windows and Linux'
	},
	platforms: {
		macos: {
			detail: 'Apple silicon · macOS 14 or later',
			note: 'Open the disk image and drag Anyamp to Applications. The first time, right-click it and choose Open.'
		},
		windows: {
			detail: '64-bit · Windows 10 (1809) or 11',
			note: 'Unzip it anywhere and run Anyamp.exe. If SmartScreen asks, choose More info, then Run anyway.'
		},
		linux: {
			detail: 'x86_64 · GTK 4.14+, e.g. Ubuntu 24.04',
			note: 'Extract it and run ./Anyamp. It needs GTK 4.14 and WebKitGTK 6, as on Ubuntu 24.04 or newer.'
		}
	},
	hero: {
		badge: 'Free',
		badgeText: 'No ads, no account, every platform',
		line1: 'All your music.',
		line2: 'Every source.',
		line3: 'One player.',
		body: 'Your files, Spotify, YouTube, Apple Music, SoundCloud and thousands of live radio stations, in one beautiful app. Dressed in the Winamp skins you grew up with. Free, for macOS, Windows and Linux.',
		shotAlt: 'Anyamp’s Radio page: a world map dotted with live stations and a list of what is on the air.',
		winampAlt: 'The classic Winamp 2.91 player, playing in Anyamp.'
	},
	sources: {
		title: 'One library, everything you listen to',
		files: 'Your music files',
		radio: 'Live radio',
		links: 'Pasted links'
	},
	features: {
		eyebrow: 'Features',
		title: 'A music player that does more than play.',
		body: 'Watch your music, scratch it, dress it up. Everything is built into one fast, native app.',
		visualizer: {
			title: 'Visualizers that hear it',
			body: 'Shader worlds that move with the bass, the beat and the highs of what plays. Pick Horizon, Aurora, Nebula and more, full screen or beside your music. On macOS they hear Spotify and YouTube too.',
			video: 'The Horizon visualizer: a neon synthwave valley racing toward a setting sun, in time with the music.'
		},
		dj: {
			title: 'A DJ deck for every song',
			body: 'Put a record on and scratch it, forwards and back. Pitch fader, filter, echo and a backspin, with the needle on your own track.',
			alt: 'Anyamp’s DJ deck: a turntable with a spinning record, a tonearm, filter and echo knobs and a pitch fader.'
		},
		themes: {
			title: 'Make it yours',
			body: 'Synthwave, Frutiger Aero, Vinyl Café and more, light or dark. Or pick your own colors and a background picture, and share the theme as text.',
			label: 'Theme presets'
		},
		files: {
			title: 'Your files, found for you',
			body: 'Anyamp looks through Music, Downloads, Desktop and Documents and lists every song. Type to filter.'
		},
		radio: {
			title: 'The world’s radio on a map',
			body: 'Thousands of live stations from Radio Browser. Zoom into a country, press a dot, listen.'
		},
		languages: {
			title: 'Speaks your language',
			body: 'English, Español, Português and 简体中文, following your system or your choice.'
		},
		keys: {
			title: 'Keys that just work',
			body: 'Space plays and pauses, ⌘← and ⌘→ skip, and your keyboard’s media keys too.'
		},
		updates: {
			title: 'Updates itself',
			body: 'New versions arrive on their own, signed, and install when you say so.'
		},
		links: {
			title: 'Paste a link, press play',
			body: 'A Spotify, YouTube or SoundCloud link pasted in Search becomes a track. No account needed.'
		}
	},
	skins: {
		eyebrow: 'Winamp skins',
		title: 'It really whips the llama’s… you know.',
		body: 'Anyamp wears classic .wsz and modern .wal Winamp skins, shaped windows and all. Download one below and drop it on the app to try it.',
		list: 'Skins',
		classic: 'Classic skin',
		modern: 'Modern skin',
		alt: 'Anyamp playing with the {name} skin.',
		download: 'Download {ext}',
		more: 'Thousands more live in the {museum}. Skins belong to their authors.',
		museum: 'Winamp Skin Museum',
		blurbs: {
			'base-2.91': 'The one that started it all: Winamp 2.91’s own look, pixel for pixel.',
			classified: 'Winamp 5’s brushed steel and blue glass, as a classic skin.',
			syrogenesis: 'A cockpit of cyan readouts and gunmetal, straight out of 2003.',
			headamp: 'A modern skin shaped like a head, with speakers for ears and a video screen face.',
			vanhelsing: 'A spinning buzzsaw of a player, with its own transparent shape.'
		}
	},
	pricing: {
		eyebrow: 'Pricing',
		title: 'Free. Entirely.',
		body: 'Anyamp is a labor of love, made by one person. It costs nothing and always will. If it makes your days sound better, you can chip in.',
		forever: 'forever',
		included: [
			'Every feature, on every platform',
			'Spotify, YouTube, Apple Music, SoundCloud and radio',
			'Winamp skins, themes and visualizers',
			'Updates, forever',
			'No ads, no account, no tracking'
		],
		get: 'Get Anyamp',
		supportTitle: 'Support Anyamp',
		supportBody: 'A coffee, a record, whatever feels right. Every bit keeps new features and new platforms coming.',
		donate: 'Donate with Stripe',
		soon: 'Donations open soon',
		secure: 'Secure checkout by Stripe. Any amount.'
	},
	downloads: {
		eyebrow: 'Download',
		title: 'Press play in a minute.',
		body: 'For every desktop. It keeps itself up to date.',
		yours: 'Your system'
	},
	faq: {
		eyebrow: 'Questions',
		title: 'Good to know.',
		items: [
			{
				id: 'free',
				q: 'Is Anyamp really free?',
				a: 'Yes. Every feature, on every platform, with no ads and no account. If you would like to support it, there is a donate button above, entirely optional.'
			},
			{
				id: 'spotify',
				q: 'Do I need Spotify Premium or an API key?',
				a: 'No API key. To play your Spotify library and playlists, sign in to Spotify inside Anyamp; Spotify itself requires Premium for full playback. Pasted YouTube and SoundCloud links play with no account at all, and pasted Spotify links play 30-second previews.'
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
		]
	},
	footer: {
		tagline: 'All your music. Every source. One player.',
		sub: 'Free for macOS, Windows and Linux.',
		label: 'Footer',
		github: 'Anyamp on GitHub',
		trademark: 'Winamp is a trademark of its owners. Anyamp is not affiliated with Winamp.'
	}
};

type Widen<T> = T extends string
	? string
	: T extends readonly (infer U)[]
		? Widen<U>[]
		: { [K in keyof T]: Widen<T[K]> };

export type Messages = Widen<typeof en>;
