<script lang="ts">
	import DownloadButton from '#lib/components/DownloadButton.svelte';
	import Picture from '#lib/components/Picture.svelte';

	interface Props {
		version: string;
	}

	let { version }: Props = $props();
</script>

<section class="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32" aria-labelledby="hero-title">
	<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
		<div
			class="absolute -top-[20%] left-[8%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.55),transparent)] animate-drift"
		></div>
		<div
			class="absolute top-[4%] right-[-6%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(217_70_239/0.42),transparent)] animate-drift-slow"
		></div>
		<div
			class="absolute top-[38%] left-[38%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(251_113_133/0.28),transparent)] animate-drift"
		></div>
		<div
			class="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_30%,black,transparent)]"
		></div>
		<div class="absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent to-bg"></div>
	</div>

	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="flex flex-col items-center text-center">
			<a
				href="#features"
				class="group mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-3 pl-1.5 text-[13px] text-fg/80 backdrop-blur transition-colors hover:bg-white/[0.08]"
			>
				<span class="bg-brand rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">New</span>
				Version {version}: your local files, Español and 简体中文
				<span class="text-muted-fg transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
			</a>

			<h1
				id="hero-title"
				class="text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-balance"
			>
				<span class="block">All your music.</span>
				<span class="block text-fg/90">Every source.</span>
				<span class="text-brand block pb-[0.08em]">One player.</span>
			</h1>

			<p class="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted-fg sm:text-xl">
				Your files, Spotify, YouTube, Apple Music, SoundCloud and thousands of live radio stations, in one beautiful app.
				Dressed in the Winamp skins you grew up with. Free, for macOS, Windows and Linux.
			</p>

			<div class="mt-10">
				<DownloadButton {version} />
			</div>
		</div>

		<div class="relative mx-auto mt-20 max-w-6xl [perspective:2400px] sm:mt-24">
			<div
				class="absolute -inset-x-10 top-10 bottom-0 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_40%,rgb(168_85_247/0.45),transparent)]"
				aria-hidden="true"
			></div>
			<div
				class="origin-top rounded-[18px] border border-white/10 bg-card/60 p-1.5 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)] ring-1 ring-black/40 sm:rounded-[22px] sm:p-2 motion-safe:[transform:rotateX(10deg)] motion-safe:transition-transform motion-safe:duration-1000 motion-safe:hover:[transform:rotateX(2deg)]"
			>
				<Picture
					src="radio"
					widths={[640, 1280, 1920]}
					width={1920}
					height={1050}
					sizes="(min-width: 1152px) 1152px, 100vw"
					alt="Anyamp's Radio page: a world map dotted with live stations and a list of what is on the air."
					eager
					class="h-auto w-full rounded-[12px] sm:rounded-[16px]"
				/>
			</div>

			<div
				class="absolute -right-2 -bottom-12 w-[46%] max-w-[440px] rotate-[-3deg] drop-shadow-[0_30px_40px_rgb(0_0_0/0.7)] sm:-right-10 sm:-bottom-16"
			>
				<Picture
					src="skins/base-2.91"
					widths={[]}
					width={1100}
					height={464}
					alt="The classic Winamp 2.91 player, playing in Anyamp."
					class="h-auto w-full [image-rendering:pixelated]"
				/>
			</div>
		</div>
	</div>
</section>
