<script lang="ts">
	import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/svelte/menu';
	import Icon from '#lib/components/Icon.svelte';
	import icon from '#lib/assets/icon.svg';
	import { LOCALES, href, useI18n } from '#lib/i18n/index.ts';

	const { m, locale } = useI18n();

	const links = [
		{ href: '#features', label: m.nav.features },
		{ href: '#skins', label: m.nav.skins },
		{ href: '#pricing', label: m.nav.pricing },
		{ href: '#faq', label: m.nav.faq }
	];

	let scrolled = $state(false);
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 24)} />

<a
	href="#main"
	class="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg focus:translate-y-0"
	>{m.nav.skip}</a
>

<header class="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
	<nav
		aria-label="Main"
		class={[
			'mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border pr-2 pl-4 transition-[background-color,border-color,box-shadow] duration-500',
			scrolled
				? 'border-white/10 bg-bg/70 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl'
				: 'border-transparent bg-transparent'
		]}
	>
		<a href={href(locale)} class="flex items-center gap-2.5 font-bold tracking-tight" aria-label={m.nav.home}>
			<img src={icon} alt="" width="28" height="28" class="size-7 rounded-lg" />
			<span class="text-[17px]">Anyamp</span>
		</a>
		<ul class="hidden items-center gap-1 md:flex">
			{#each links as link (link.href)}
				<li>
					<a href={link.href} class="rounded-full px-3.5 py-2 text-sm font-medium text-fg/75 transition-colors hover:bg-white/[0.06] hover:text-fg">
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
		<div class="flex items-center gap-1.5">
			<Menu>
				<MenuTrigger
					aria-label={m.nav.language}
					class="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-fg/80 transition-colors hover:bg-white/[0.07] hover:text-fg data-open:bg-white/[0.07]"
				>
					<Icon name="globe" size={17} />
					<span class="hidden sm:inline">{locale.label}</span>
					<Icon name="chevron" size={14} class="transition-transform duration-300 in-data-open:rotate-180" />
				</MenuTrigger>
				<MenuContent
					sideOffset={8}
					align="end"
					class="z-50 min-w-[13rem] rounded-2xl border border-white/10 bg-popover/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
				>
					{#each LOCALES as other (other.tag)}
						<MenuItem
							class="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm outline-none data-highlighted:bg-white/[0.07]"
						>
							{#snippet render({ props })}
								<a {...props} href={href(other)} hreflang={other.tag} lang={other.tag} data-sveltekit-reload>
									{other.label}
									{#if other === locale}<Icon name="check" size={16} class="text-primary" />{/if}
								</a>
							{/snippet}
						</MenuItem>
					{/each}
				</MenuContent>
			</Menu>
			<a
				href="#download"
				class="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-semibold whitespace-nowrap text-bg transition-transform duration-300 ease-(--ease-out-expo) hover:-translate-y-px"
			>
				<Icon name="download" size={16} /> {m.nav.download}
			</a>
		</div>
	</nav>
</header>
