<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import icon from '#lib/assets/icon.svg';

	const links = [
		{ href: '#features', label: 'Features' },
		{ href: '#skins', label: 'Skins' },
		{ href: '#pricing', label: 'Pricing' },
		{ href: '#faq', label: 'FAQ' }
	];

	let scrolled = $state(false);
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 24)} />

<header class="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
	<nav
		aria-label="Main"
		class={[
			'mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pr-2 pl-4 transition-[background-color,border-color,box-shadow] duration-500',
			scrolled
				? 'border-white/10 bg-bg/70 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl'
				: 'border-transparent bg-transparent'
		]}
	>
		<a href="/" class="flex items-center gap-2.5 font-bold tracking-tight" aria-label="Anyamp, home">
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
		<a
			href="#download"
			class="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-semibold text-bg transition-transform duration-300 ease-(--ease-out-expo) hover:-translate-y-px"
		>
			<Icon name="download" size={16} /> Download
		</a>
	</nav>
</header>
