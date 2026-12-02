<script lang="ts">
	import { onMount } from 'svelte';
	import BrandIcon from '#lib/components/BrandIcon.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { reveal } from '#lib/actions.ts';
	import { detectPlatform } from '#lib/platform.ts';
	import { DOWNLOADS, type Platform } from '#lib/site.ts';

	interface Props {
		version: string;
	}

	let { version }: Props = $props();

	let platform = $state<Platform | null>(null);
	onMount(() => (platform = detectPlatform()));

	const brand = { macos: 'apple', windows: 'windows', linux: 'linux' } as const;
	const notes: Record<Platform, string> = {
		macos: 'Open the disk image and drag Anyamp to Applications. The first time, right-click it and choose Open.',
		windows: 'Unzip it anywhere and run Anyamp.exe. If SmartScreen asks, choose More info, then Run anyway.',
		linux: 'Extract it and run ./Anyamp. It needs GTK 4.14 and WebKitGTK 6, as on Ubuntu 24.04 or newer.'
	};
</script>

<section id="download" class="relative scroll-mt-24 py-28 sm:py-36" aria-labelledby="download-title">
	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="mx-auto max-w-3xl text-center" use:reveal data-reveal>
			<p class="text-brand text-sm font-semibold tracking-[0.2em] uppercase">Download</p>
			<h2 id="download-title" class="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
				Press play in a minute.
			</h2>
			<p class="mt-5 text-lg text-muted-fg">Version {version}, for every desktop. It keeps itself up to date.</p>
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
							Your system
						</span>
					{/if}
					<span class="grid size-14 place-items-center rounded-2xl bg-white/[0.06]">
						<BrandIcon name={brand[download.platform]} size={26} />
					</span>
					<h3 class="mt-6 text-2xl font-bold tracking-tight">{download.name}</h3>
					<p class="mt-1 text-sm text-muted-fg">{download.detail}</p>
					<p class="mt-5 text-[15px] leading-relaxed text-pretty text-muted-fg">{notes[download.platform]}</p>
					<a
						href={download.url}
						download
						class={[
							'mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full font-semibold transition-transform duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5',
							mine ? 'bg-brand text-white' : 'bg-white/[0.07] text-fg hover:bg-white/[0.11]'
						]}
					>
						<Icon name="download" size={18} /> Download for {download.name}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
