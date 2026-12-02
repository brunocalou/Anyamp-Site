import type { Platform } from './site';

interface UADataNavigator extends Navigator {
	userAgentData?: { platform?: string; mobile?: boolean };
}

/** The visitor's desktop system, or null on phones, tablets and what cannot be told. */
export function detectPlatform(): Platform | null {
	const nav = navigator as UADataNavigator;
	const ua = nav.userAgent;
	if (nav.userAgentData?.mobile || /iPhone|iPad|iPod|Android/i.test(ua)) return null;
	// iPadOS reports a Mac: a Mac has no touch screen.
	const platform = `${nav.userAgentData?.platform ?? ''} ${nav.platform ?? ''} ${ua}`;
	if (/Mac/i.test(platform)) return nav.maxTouchPoints > 1 ? null : 'macos';
	if (/Win/i.test(platform)) return 'windows';
	if (/Linux|X11|CrOS/i.test(platform)) return 'linux';
	return null;
}
