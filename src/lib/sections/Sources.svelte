<script lang="ts">
	import { useI18n } from '#lib/i18n/index.ts';

	const { m } = useI18n();
	const sources = [
		{ name: m.sources.files, color: 'var(--color-local)' },
		{ name: 'Spotify', color: 'var(--color-spotify)' },
		{ name: 'YouTube', color: 'var(--color-youtube)' },
		{ name: 'Apple Music', color: 'var(--color-applemusic)' },
		{ name: 'SoundCloud', color: 'var(--color-soundcloud)' },
		{ name: m.sources.radio, color: 'var(--color-radio)' },
		{ name: m.sources.links, color: 'var(--color-brand-via)' }
	];
</script>

<section class="relative border-y border-white/[0.06] py-10" aria-labelledby="sources-title">
	<h2 id="sources-title" class="mb-6 px-5 text-center text-[11px] font-semibold tracking-[0.18em] text-balance text-muted-fg uppercase sm:text-xs sm:tracking-[0.25em]">
		{m.sources.title}
	</h2>
	<div class="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
		<ul class="flex w-max gap-4 animate-marquee motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
			{#each [0, 1] as copy (copy)}
				{#each sources as source (source.name)}
					<li
						class="flex shrink-0 items-center gap-3 rounded-full border border-white/[0.07] bg-white/[0.03] px-6 py-3 text-lg font-medium text-fg/90 motion-reduce:[&:nth-child(n+8)]:hidden"
						aria-hidden={copy === 1 ? 'true' : undefined}
					>
						<span class="size-2.5 rounded-full shadow-[0_0_14px] shadow-current" style:background={source.color} style:color={source.color}></span>
						{source.name}
					</li>
				{/each}
			{/each}
		</ul>
	</div>
</section>
