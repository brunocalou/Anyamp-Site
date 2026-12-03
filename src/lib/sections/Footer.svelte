<script lang="ts">
	import BrandIcon from '#lib/components/BrandIcon.svelte';
	import { GITHUB_URL } from '#lib/site.ts';
	import { useI18n } from '#lib/i18n/index.ts';

	const { m } = useI18n();

	const year = new Date().getFullYear();
</script>

<footer class="relative overflow-hidden border-t border-white/[0.06] pt-20 pb-10">
	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
			<div class="max-w-sm">
				<p class="text-lg font-semibold tracking-tight">{m.footer.tagline}</p>
				<p class="mt-2 text-sm text-muted-fg">{m.footer.sub}</p>
			</div>
			<nav aria-label={m.footer.label} class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-fg">
				<a href="#features" class="hover:text-fg">{m.nav.features}</a>
				<a href="#skins" class="hover:text-fg">{m.nav.skins}</a>
				<a href="#pricing" class="hover:text-fg">{m.nav.pricing}</a>
				<a href="#download" class="hover:text-fg">{m.nav.download}</a>
				<a
					href={GITHUB_URL}
					rel="noopener"
					class="grid size-10 place-items-center rounded-full border border-white/10 text-fg transition-colors hover:bg-white/[0.07]"
					aria-label={m.footer.github}
				>
					<BrandIcon name="github" size={18} />
				</a>
			</nav>
		</div>

		<p
			class="text-brand mt-16 pb-[0.12em] text-center text-[clamp(4.5rem,22vw,19rem)] leading-none font-extrabold tracking-[-0.06em] select-none opacity-90"
			aria-hidden="true"
		>
			Anyamp
		</p>

		<div class="mt-10 flex flex-col items-center justify-between gap-3 text-xs text-muted-fg sm:flex-row">
			<p>© {year} Bruno Calou</p>
			<p>{m.footer.trademark}</p>
		</div>
	</div>
</footer>
