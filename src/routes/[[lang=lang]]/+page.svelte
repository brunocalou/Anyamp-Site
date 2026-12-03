<script lang="ts">
	import { untrack } from 'svelte';
	import Download from '#lib/sections/Download.svelte';
	import Faq from '#lib/sections/Faq.svelte';
	import Features from '#lib/sections/Features.svelte';
	import Footer from '#lib/sections/Footer.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import Nav from '#lib/sections/Nav.svelte';
	import Pricing from '#lib/sections/Pricing.svelte';
	import Skins from '#lib/sections/Skins.svelte';
	import Sources from '#lib/sections/Sources.svelte';
	import { LOCALES, href, setI18n } from '#lib/i18n/index.ts';
	import { DOWNLOADS, GITHUB_URL, SITE_URL } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// Each language is its own page, and a language link loads it anew: the page's data never
	// changes while it shows, so its first value is the one to keep.
	const { m, tag } = untrack(() => data);
	const locale = LOCALES.find((l) => l.tag === tag) ?? LOCALES[0];
	setI18n({ m, locale });

	const url = (path: string) => `${SITE_URL}${path}`;
	const canonical = url(href(locale));

	const structured = JSON.stringify([
		{
			'@context': 'https://schema.org',
			'@type': 'SoftwareApplication',
			name: 'Anyamp',
			applicationCategory: 'MultimediaApplication',
			operatingSystem: 'macOS, Windows, Linux',
			description: m.meta.description,
			inLanguage: locale.tag,
			url: canonical,
			image: `${SITE_URL}/og.jpg`,
			downloadUrl: DOWNLOADS.map((d) => d.url),
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
			author: { '@type': 'Person', name: 'Bruno Calou' },
			sameAs: [GITHUB_URL]
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			inLanguage: locale.tag,
			mainEntity: m.faq.items.map((f) => ({
				'@type': 'Question',
				name: f.q,
				acceptedAnswer: { '@type': 'Answer', text: f.a }
			}))
		}
	]).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<title>{m.meta.title}</title>
	<meta name="description" content={m.meta.description} />
	<link rel="canonical" href={canonical} />
	{#each LOCALES as alternate (alternate.tag)}
		<link rel="alternate" hreflang={alternate.tag} href={url(href(alternate))} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={url('/')} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Anyamp" />
	<meta property="og:locale" content={locale.og} />
	{#each LOCALES.filter((l) => l !== locale) as alternate (alternate.tag)}
		<meta property="og:locale:alternate" content={alternate.og} />
	{/each}
	<meta property="og:title" content={m.meta.title} />
	<meta property="og:description" content={m.meta.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="{SITE_URL}/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={m.meta.ogAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={m.meta.title} />
	<meta name="twitter:description" content={m.meta.description} />
	<meta name="twitter:image" content="{SITE_URL}/og.jpg" />
	<link
		rel="preload"
		as="image"
		type="image/avif"
		imagesrcset="/img/radio-640.avif 640w, /img/radio-1280.avif 1280w, /img/radio-1920.avif 1920w"
		imagesizes="(min-width: 1024px) 1024px, 100vw"
		fetchpriority="high"
	/>
	{@html `<script type="application/ld+json">${structured}</script>`}
</svelte:head>

<Nav />
<main id="main">
	<Hero />
	<Sources />
	<Features />
	<Skins />
	<Pricing />
	<Download />
	<Faq />
</main>
<Footer />
