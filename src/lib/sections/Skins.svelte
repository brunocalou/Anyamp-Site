<script lang="ts">
	import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/svelte/tabs';
	import BrandIcon from '#lib/components/BrandIcon.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import { reveal } from '#lib/actions.ts';
	import { SKINS } from '#lib/site.ts';
	import { format, useI18n } from '#lib/i18n/index.ts';

	const { m } = useI18n();
	// The skin formats in the text show as code.
	const bodyParts = m.skins.body.split(/(\.wsz|\.wal)/);
	const [museumBefore, museumAfter] = m.skins.more.split('{museum}');
</script>

<section id="skins" class="relative scroll-mt-24 overflow-hidden py-28 sm:py-36" aria-labelledby="skins-title">
	<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
		<div class="absolute top-1/3 left-1/2 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(249_56_33/0.16),transparent)]"></div>
	</div>

	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="grid items-end gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" use:reveal data-reveal>
			<div>
				<p class="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] text-[#f93821] uppercase">
					<BrandIcon name="winamp" size={16} /> {m.skins.eyebrow}
				</p>
				<h2 id="skins-title" class="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
					{m.skins.title}
				</h2>
			</div>
			<p class="text-lg text-pretty text-muted-fg">
				{#each bodyParts as part, i (i)}{#if part === '.wsz' || part === '.wal'}<code
							class="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.9em] text-fg">{part}</code
						>{:else}{part}{/if}{/each}
			</p>
		</div>

		<Tabs defaultValue={SKINS[0].id} class="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
			<TabsList
				aria-label={m.skins.list}
				class="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0"
			>
				{#each SKINS as skin (skin.id)}
					<TabsTab
						value={skin.id}
						class="group flex shrink-0 items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-card px-4 py-3.5 text-left transition-colors hover:border-white/15 data-selected:border-transparent data-selected:bg-white/[0.08] lg:shrink"
					>
						<span class="flex flex-col">
							<span class="font-semibold whitespace-nowrap">{skin.name}</span>
							<span class="text-xs text-muted-fg">{skin.kind === 'classic' ? m.skins.classic : m.skins.modern}</span>
						</span>
						<span class="hidden size-2 rounded-full bg-white/15 transition-colors group-data-selected:bg-[#f93821] lg:block" aria-hidden="true"></span>
					</TabsTab>
				{/each}
			</TabsList>

			{#each SKINS as skin (skin.id)}
				<TabsPanel value={skin.id} class="outline-none">
					<div class="overflow-hidden rounded-[var(--radius-xl)] border border-white/[0.08] bg-card">
						<div
							class="relative grid aspect-[16/10] place-items-center overflow-hidden bg-[radial-gradient(circle_at_center,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:18px_18px] p-6 sm:p-12"
						>
							<div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgb(139_92_246/0.22),transparent)]" aria-hidden="true"></div>
							<div class="relative flex h-full w-full items-center justify-center">
								<Picture
									src="skins/{skin.id}"
									widths={[]}
									width={skin.width}
									height={skin.height}
									alt={format(m.skins.alt, { name: skin.name })}
									class="h-auto max-h-full w-auto max-w-full object-contain drop-shadow-[0_24px_40px_rgb(0_0_0/0.65)] {skin.kind === 'classic' ? '[image-rendering:pixelated]' : ''}"
									style="max-width: min(100%, {skin.displayWidth}px)"
								/>
							</div>
						</div>
						<div class="flex flex-col gap-4 border-t border-white/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<p class="font-semibold">{skin.name}</p>
								<p class="mt-1 text-sm text-pretty text-muted-fg">{m.skins.blurbs[skin.id]}</p>
							</div>
							<a
								href="/skins/{skin.file}"
								download
								class="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10"
							>
								<Icon name="download" size={16} />
								{format(m.skins.download, { ext: skin.file.split('.').pop()?.toUpperCase() ?? '' })}
							</a>
						</div>
					</div>
				</TabsPanel>
			{/each}
		</Tabs>

		<p class="mt-8 text-sm text-muted-fg" use:reveal data-reveal>
			{museumBefore}<a
				href="https://skins.webamp.org"
				class="font-medium text-fg underline decoration-white/30 underline-offset-4 hover:decoration-white"
				rel="noopener">{m.skins.museum}</a
			>{museumAfter}
		</p>
	</div>
</section>
