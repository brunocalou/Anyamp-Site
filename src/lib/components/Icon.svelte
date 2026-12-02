<script lang="ts">
	const paths = {
		download: 'M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2',
		arrow: 'M5 12h14m-6-6 6 6-6 6',
		check: 'm5 12.5 4.5 4.5L19 7.5',
		heart: 'M12 20s-7.5-4.6-9.2-9.3C1.7 7.5 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.5 3 4.4 6.2C19.5 15.4 12 20 12 20Z',
		chevron: 'm6 9 6 6 6-6',
		radio: 'M4.9 19.1a10 10 0 0 1 0-14.2m2.9 11.3a6 6 0 0 1 0-8.4m8.4 0a6 6 0 0 1 0 8.4m2.9-11.3a10 10 0 0 1 0 14.2M12 12h.01',
		waves: 'M2 12h2m3-5v10m4-13v16m4-11v6m4-9v12m3-6h0',
		disc: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6-9-3 3',
		palette: 'M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.4 3.4c.4.4.4 1 0 1.4-.7.8-1.6 1.2-2.6 1.2ZM7.5 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm4-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm5 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
		folder: 'M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z',
		globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z',
		keyboard: 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm2 4h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8',
		refresh: 'M20.5 12a8.5 8.5 0 1 1-2.6-6.1L20.5 8.4M20.5 3.5v4.9h-4.9',
		sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 13 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z',
		languages: 'm5 8 6 6m-7 0 6-6 2-3M2 5h12M7 2h1m14 20-5-10-5 10m2-4h6',
		upload: 'M12 21V9m0 0-4.5 4.5M12 9l4.5 4.5M4 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2',
		search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3',
		layers: 'm12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5'
	} as const;

	interface Props {
		name: keyof typeof paths;
		size?: number;
		class?: string;
	}

	let { name, size = 20, class: className = '' }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={className}
>
	<path d={paths[name]} />
</svg>
