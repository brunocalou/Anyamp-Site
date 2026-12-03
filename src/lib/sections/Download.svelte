<script lang="ts">
	import { onMount } from 'svelte';
	import BrandIcon from '#lib/components/BrandIcon.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { reveal } from '#lib/actions.ts';
	import { detectPlatform } from '#lib/platform.ts';
	import { DOWNLOADS, type Platform } from '#lib/site.ts';
	import { format, useI18n } from '#lib/i18n/index.ts';

	const { m } = useI18n();

	let platform = $state<Platform | null>(null);
	onMount(() => (platform = detectPlatform()));

	const brand = { macos: 'apple', windows: 'windows', linux: 'linux' } as const;
</script>

<section id="download" class="relative scroll-mt-24 py-28 sm:py-36" aria-labelledby="download-title">
	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="mx-auto max-w-3xl text-center" use:reveal data-reveal>
			<p class="text-brand text-sm font-semibold tracking-[0.2em] uppercase">{m.downloads.eyebrow}</p>
			<h2 id="download-title" class="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
				{m.downloads.title}
			</h2>
			<p class="mt-5 text-lg text-muted-fg">{m.downloads.body}</p>
		</div>

		<ul class="mt-16 grid gap-5 md:grid-cols-3">
			{#each DOWNLOADS as download, i (download.platform)}
				{const mine = $derived(download.platform === platform)}
				<li
					use:reveal={i * 90}
					data-reveal
					class={[
						'relative flex flex-col rounded-[var(--radius-xl)] p-7 transition-colors duration-500',
						mine ? 'ring-brand shadow-[0_30px_80px_-40px] shadow-fuchsia-500/50' : 'border border-white/[0.07] bg-card'
					]}
				>
					{#if mine}
						<span class="bg-brand absolute -top-3 left-7 rounded-full px-3 py-1 text-xs font-semibold text-white">
							{m.downloads.yours}
						</span>
					{/if}
					<span class="grid size-14 place-items-center rounded-2xl bg-white/[0.06]">
						<BrandIcon name={brand[download.platform]} size={26} />
					</span>
					<h3 class="mt-6 text-2xl font-bold tracking-tight">{download.name}</h3>
					<p class="mt-1 text-sm text-muted-fg">{m.platforms[download.platform].detail}</p>
					<p class="mt-5 mb-8 text-[15px] leading-relaxed text-pretty text-muted-fg">{m.platforms[download.platform].note}</p>
					<a
						href={download.url}
						download
						class={[
							'mt-auto inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[15px] leading-tight font-semibold transition-transform duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5',
							mine ? 'bg-brand text-white' : 'bg-white/[0.07] text-fg hover:bg-white/[0.11]'
						]}
					>
						<Icon name="download" size={18} class="shrink-0" />
						<span class="min-w-0 text-left">{format(m.download.forPlatform, { name: download.name })}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
