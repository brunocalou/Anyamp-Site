<script lang="ts">
	interface Props {
		/** The image's path under /img, without its width or extension. */
		src: string;
		/** The widths made for it (scripts/images.sh); none for a single file. */
		widths: number[];
		width: number;
		height: number;
		alt: string;
		sizes?: string;
		eager?: boolean;
		class?: string;
		style?: string;
	}

	let { src, widths, width, height, alt, sizes = '100vw', eager = false, class: className = '', style }: Props = $props();

	const file = (ext: string, w?: number) => (w ? `/img/${src}-${w}.${ext}` : `/img/${src}.${ext}`);
	const srcset = (ext: string) =>
		widths.length ? widths.map((w) => `${file(ext, w)} ${w}w`).join(', ') : file(ext);
	const fallback = $derived(file('png', widths.at(-1)));
</script>

<picture>
	<source type="image/avif" srcset={srcset('avif')} sizes={widths.length ? sizes : undefined} />
	<img
		src={fallback}
		srcset={widths.length ? srcset('png') : undefined}
		sizes={widths.length ? sizes : undefined}
		{width}
		{height}
		{alt}
		class={className}
		{style}
		loading={eager ? 'eager' : 'lazy'}
		decoding={eager ? 'sync' : 'async'}
		fetchpriority={eager ? 'high' : 'auto'}
	/>
</picture>
