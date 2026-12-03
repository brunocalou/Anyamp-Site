<script lang="ts">
	import { onMount } from 'svelte';
	import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/svelte/menu';
	import { DOWNLOADS, type Platform } from '#lib/site.ts';
	import { detectPlatform } from '#lib/platform.ts';
	import { format, useI18n } from '#lib/i18n/index.ts';
	import BrandIcon from './BrandIcon.svelte';
	import Icon from './Icon.svelte';

	interface Props {
		size?: 'md' | 'lg';
	}

	let { size = 'lg' }: Props = $props();
	const { m } = useI18n();

	// Until the page knows the visitor's system, the button leads to all of them.
	let platform = $state<Platform | null>(null);
	let known = $state(false);
	onMount(() => {
		platform = detectPlatform();
		known = true;
	});

	const brand = { macos: 'apple', windows: 'windows', linux: 'linux' } as const;
	const primary = $derived(DOWNLOADS.find((d) => d.platform === platform));
	const others = $derived(DOWNLOADS.filter((d) => d.platform !== platform));
	const large = $derived(size === 'lg');
</script>

<div class="flex flex-col items-center gap-3 sm:items-start">
	<div class="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
		<a
			href={primary?.url ?? '#download'}
			download={primary ? '' : undefined}
			class={[
				'group bg-brand relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold text-white shadow-[0_10px_40px_-10px] shadow-fuchsia-500/60 transition-[transform,box-shadow] duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:shadow-fuchsia-500/80 active:translate-y-0 active:scale-[0.98]',
				large ? 'h-14 min-w-[16.5rem] px-7 text-[17px] whitespace-nowrap' : 'h-11 min-w-[13rem] px-5 text-[15px]'
			]}
		>
			<span
				class="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
				aria-hidden="true"
			></span>
			{#if primary}
				<BrandIcon name={brand[primary.platform]} size={large ? 20 : 17} />
				<span>{format(m.download.forPlatform, { name: primary.name })}</span>
			{:else}
				<Icon name="download" size={large ? 20 : 17} />
				<span>{m.download.generic}</span>
			{/if}
		</a>

		<Menu>
			<MenuTrigger
				class={[
					'inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] font-medium text-fg/90 backdrop-blur transition-colors hover:bg-white/[0.08] data-open:bg-white/[0.08]',
					large ? 'h-14 min-w-[12.5rem] px-5 text-[15px]' : 'h-11 min-w-[11rem] px-4 text-sm'
				]}
			>
				{primary ? m.download.other : m.download.choose}
				<Icon name="chevron" size={16} class="transition-transform duration-300 in-data-open:rotate-180" />
			</MenuTrigger>
			<MenuContent
				sideOffset={8}
				align="start"
				class="z-50 min-w-[17rem] rounded-2xl border border-white/10 bg-popover/95 p-1.5 text-left shadow-2xl shadow-black/60 backdrop-blur-xl"
			>
				{#each known && primary ? others : DOWNLOADS as download (download.platform)}
					<MenuItem
						class="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 outline-none data-highlighted:bg-white/[0.07]"
					>
						{#snippet render({ props })}
							<a {...props} href={download.url} download>
								<span class="grid size-9 place-items-center rounded-lg bg-white/[0.06] text-fg">
									<BrandIcon name={brand[download.platform]} size={17} />
								</span>
								<span class="flex flex-col items-start">
									<span class="text-sm font-semibold">{download.name}</span>
									<span class="text-xs text-muted-fg">{m.platforms[download.platform].detail}</span>
								</span>
							</a>
						{/snippet}
					</MenuItem>
				{/each}
			</MenuContent>
		</Menu>
	</div>
	<p class="text-[13px] text-muted-fg">
		{m.download.free} · {primary ? m.platforms[primary.platform].detail : m.download.everywhere}
	</p>
</div>
