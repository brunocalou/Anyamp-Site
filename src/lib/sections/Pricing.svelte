<script lang="ts">
	import BrandIcon from '#lib/components/BrandIcon.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { reveal } from '#lib/actions.ts';
	import { STRIPE_URL } from '#lib/site.ts';

	const included = [
		'Every feature, on every platform',
		'Spotify, YouTube, Apple Music, SoundCloud and radio',
		'Winamp skins, themes and visualizers',
		'Updates, forever',
		'No ads, no account, no tracking'
	];
</script>

<section id="pricing" class="relative scroll-mt-24 py-28 sm:py-36" aria-labelledby="pricing-title">
	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="mx-auto max-w-3xl text-center" use:reveal data-reveal>
			<p class="text-brand text-sm font-semibold tracking-[0.2em] uppercase">Pricing</p>
			<h2 id="pricing-title" class="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
				Free. Entirely.
			</h2>
			<p class="mt-5 text-lg text-pretty text-muted-fg">
				Anyamp is a labor of love, made by one person. It costs nothing and always will. If it makes your days sound
				better, you can chip in.
			</p>
		</div>

		<div class="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
			<div use:reveal data-reveal class="ring-brand relative overflow-hidden rounded-[var(--radius-xl)] p-8 sm:p-10">
				<div class="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(217_70_239/0.3),transparent)] blur-2xl" aria-hidden="true"></div>
				<p class="text-sm font-semibold text-muted-fg">Anyamp</p>
				<p class="mt-3 flex items-baseline gap-2">
					<span class="text-7xl font-extrabold tracking-tight sm:text-8xl">$0</span>
					<span class="text-muted-fg">forever</span>
				</p>
				<ul class="mt-8 grid gap-3.5">
					{#each included as item (item)}
						<li class="flex items-start gap-3 text-[15px]">
							<span class="bg-brand mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white">
								<Icon name="check" size={13} />
							</span>
							{item}
						</li>
					{/each}
				</ul>
				<a
					href="#download"
					class="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 font-semibold text-bg transition-transform duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5"
				>
					<Icon name="download" size={18} /> Get Anyamp
				</a>
			</div>

			<div
				use:reveal={120}
				data-reveal
				class="relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-white/[0.07] bg-card p-8 sm:p-10"
			>
				<span class="grid size-12 place-items-center rounded-2xl bg-[#635bff]/15 text-[#a5a0ff]">
					<Icon name="heart" size={22} />
				</span>
				<h3 class="mt-6 text-2xl font-bold tracking-tight">Support Anyamp</h3>
				<p class="mt-3 text-pretty text-muted-fg">
					A coffee, a record, whatever feels right. Every bit keeps new features and new platforms coming.
				</p>
				<div class="mt-auto pt-10">
					{#if STRIPE_URL}
						<a
							href={STRIPE_URL}
							rel="noopener"
							class="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#635bff] px-6 font-semibold text-white shadow-[0_12px_40px_-12px] shadow-[#635bff] transition-[transform,background-color] duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:bg-[#7a73ff]"
						>
							<BrandIcon name="stripe" size={18} /> Donate with Stripe
						</a>
					{:else}
						<span
							class="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#635bff]/30 px-6 font-semibold text-white/80"
							aria-disabled="true"
						>
							<BrandIcon name="stripe" size={18} /> Donations open soon
						</span>
					{/if}
					<p class="mt-3 text-center text-xs text-muted-fg">Secure checkout by Stripe. Any amount.</p>
				</div>
			</div>
		</div>
	</div>
</section>
