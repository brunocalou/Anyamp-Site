<script lang="ts">
	import Download from '#lib/sections/Download.svelte';
	import Faq from '#lib/sections/Faq.svelte';
	import Features from '#lib/sections/Features.svelte';
	import Footer from '#lib/sections/Footer.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import Nav from '#lib/sections/Nav.svelte';
	import Pricing from '#lib/sections/Pricing.svelte';
	import Skins from '#lib/sections/Skins.svelte';
	import Sources from '#lib/sections/Sources.svelte';
	import { DESCRIPTION, DOWNLOADS, FAQ, GITHUB_URL, SITE_URL, TITLE } from '#lib/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const structured = $derived(
		JSON.stringify([
			{
				'@context': 'https://schema.org',
				'@type': 'SoftwareApplication',
				name: 'Anyamp',
				applicationCategory: 'MultimediaApplication',
				operatingSystem: 'macOS, Windows, Linux',
				softwareVersion: data.version,
				description: DESCRIPTION,
				url: SITE_URL,
				image: `${SITE_URL}/og.jpg`,
				downloadUrl: DOWNLOADS.map((d) => d.url),
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
				author: { '@type': 'Person', name: 'Bruno Calou' },
				sameAs: [GITHUB_URL]
			},
			{
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: FAQ.map((f) => ({
					'@type': 'Question',
					name: f.q,
					acceptedAnswer: { '@type': 'Answer', text: f.a }
				}))
			}
		]).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESCRIPTION} />
	<link rel="canonical" href={SITE_URL} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Anyamp" />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:url" content={SITE_URL} />
	<meta property="og:image" content="{SITE_URL}/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Anyamp's radio map, with the words: All your music. Every source. One player." />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content="{SITE_URL}/og.jpg" />
	<link
		rel="preload"
		as="image"
		type="image/avif"
		imagesrcset="/img/radio-640.avif 640w, /img/radio-1280.avif 1280w, /img/radio-1920.avif 1920w"
		imagesizes="(min-width: 1152px) 1152px, 100vw"
		fetchpriority="high"
	/>
	{@html `<script type="application/ld+json">${structured}</script>`}
</svelte:head>

<Nav />
<main id="main">
	<Hero version={data.version} />
	<Sources />
	<Features />
	<Skins />
	<Pricing />
	<Download version={data.version} />
	<Faq />
</main>
<Footer />
