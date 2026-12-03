<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import Picture from '#lib/components/Picture.svelte';
	import { playInView, reveal, spotlight } from '#lib/actions.ts';

	const small = [
		{
			icon: 'folder',
			title: 'Your files, found for you',
			body: 'Anyamp looks through Music, Downloads, Desktop and Documents and lists every song. Type to filter.'
		},
		{
			icon: 'radio',
			title: 'The world’s radio on a map',
			body: 'Thousands of live stations from Radio Browser. Zoom into a country, press a dot, listen.'
		},
		{
			icon: 'languages',
			title: 'Speaks your language',
			body: 'English, Español, Português and 简体中文, following your system or your choice.'
		},
		{
			icon: 'keyboard',
			title: 'Keys that just work',
			body: 'Space plays and pauses, ⌘← and ⌘→ skip, and your keyboard’s media keys too.'
		},
		{
			icon: 'refresh',
			title: 'Updates itself',
			body: 'New versions arrive on their own, signed, and install when you say so.'
		},
		{
			icon: 'search',
			title: 'Paste a link, press play',
			body: 'A Spotify, YouTube or SoundCloud link pasted in Search becomes a track. No account needed.'
		}
	] as const;

	// The app's theme presets (src/themes.rs).
	const themes = [
		{ name: 'Anyamp', gradient: ['#7c3aed', '#c026d3', '#f43f5e'] },
		{ name: 'Heavy Metal', gradient: ['#ff0000', '#bd1313', '#140000'] },
		{ name: 'Frutiger Aero', gradient: ['#06b6d4', '#38bdf8', '#4ade80'] },
		{ name: 'Synthwave', gradient: ['#f72585', '#7209b7', '#4cc9f0'] },
		{ name: 'Late Night Jazz', gradient: ['#b45309', '#d4a017', '#fde68a'] },
		{ name: 'Vinyl Café', gradient: ['#78350f', '#c2410c', '#f59e0b'] },
		{ name: 'Evergreen', gradient: ['#065f46', '#10b981', '#a3e635'] },
		{ name: 'Bubblegum', gradient: ['#f472b6', '#c084fc', '#67e8f9'] },
		{ name: 'Studio', gradient: ['#18181b', '#52525b', '#a1a1aa'] }
	];
</script>

<section id="features" class="relative scroll-mt-24 py-28 sm:py-36" aria-labelledby="features-title">
	<div class="mx-auto max-w-7xl px-5 sm:px-8">
		<div class="max-w-3xl" use:reveal data-reveal>
			<p class="text-brand text-sm font-semibold tracking-[0.2em] uppercase">Features</p>
			<h2 id="features-title" class="mt-4 text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
				A music player that does more than play.
			</h2>
			<p class="mt-5 max-w-2xl text-lg text-pretty text-muted-fg">
				Watch your music, scratch it, dress it up. Everything is built into one fast, native app.
			</p>
		</div>

		<div class="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5">
			<article
				use:reveal
				use:spotlight
				data-reveal
				class="spotlight ring-brand group relative overflow-hidden rounded-[var(--radius-xl)] md:col-span-6"
			>
				<div class="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
					<div>
						<span class="grid size-11 place-items-center rounded-xl bg-white/[0.06] text-primary"><Icon name="waves" /></span>
						<h3 class="mt-5 text-3xl font-bold tracking-tight">Visualizers that hear it</h3>
						<p class="mt-3 text-pretty text-muted-fg">
							Shader worlds that move with the bass, the beat and the highs of what plays. Pick Horizon, Aurora, Tunnel and
							more, full screen or beside your music. On macOS they hear Spotify and YouTube too.
						</p>
					</div>
					<div class="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/60">
						<video
							use:playInView
							class="aspect-[1120/472] h-auto w-full object-cover"
							width="1120"
							height="472"
							muted
							loop
							playsinline
							preload="none"
							poster="/img/visualizer-poster-1120.avif"
							aria-label="The Horizon visualizer: a neon synthwave valley racing toward a setting sun, in time with the music."
						>
							<source src="/visualizer.mp4" type="video/mp4" />
						</video>
					</div>
				</div>
			</article>

			<article
				use:reveal={80}
				use:spotlight
				data-reveal
				class="spotlight relative overflow-hidden rounded-[var(--radius-xl)] border border-white/[0.07] bg-card md:col-span-3"
			>
				<div class="p-6 sm:p-8">
					<span class="grid size-11 place-items-center rounded-xl bg-white/[0.06] text-primary"><Icon name="disc" /></span>
					<h3 class="mt-5 text-2xl font-bold tracking-tight">A DJ deck for every song</h3>
					<p class="mt-2 text-pretty text-muted-fg">
						Put a record on and scratch it, forwards and back. Pitch fader, filter, echo and a backspin, with the needle on
						your own track.
					</p>
				</div>
				<div class="px-6 pb-6 sm:px-8 sm:pb-8">
					<Picture
						src="dj"
						widths={[640, 1097]}
						width={1097}
						height={627}
						sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 90vw"
						alt="Anyamp's DJ deck: a turntable with a spinning record, a tonearm, filter and echo knobs and a pitch fader."
						class="mx-auto h-auto w-full max-w-[520px] drop-shadow-[0_20px_30px_rgb(0_0_0/0.5)]"
					/>
				</div>
			</article>

			<article
				use:reveal={160}
				use:spotlight
				data-reveal
				class="spotlight relative overflow-hidden rounded-[var(--radius-xl)] border border-white/[0.07] bg-card md:col-span-3"
			>
				<div class="p-6 sm:p-8">
					<span class="grid size-11 place-items-center rounded-xl bg-white/[0.06] text-primary"><Icon name="palette" /></span>
					<h3 class="mt-5 text-2xl font-bold tracking-tight">Make it yours</h3>
					<p class="mt-2 text-pretty text-muted-fg">
						Synthwave, Frutiger Aero, Vinyl Café and more, light or dark. Or pick your own colors and a background picture,
						and share the theme as text.
					</p>
				</div>
				<ul class="grid grid-cols-3 gap-2.5 px-6 pb-6 sm:gap-3 sm:px-8 sm:pb-8" aria-label="Theme presets">
					{#each themes as theme (theme.name)}
						<li class="overflow-hidden rounded-xl border border-white/[0.08] bg-[#100f16]">
							<div class="h-10 sm:h-12" style:background="linear-gradient(120deg, {theme.gradient.join(', ')})"></div>
							<div class="flex items-center gap-2 p-2.5">
								<span class="size-5 shrink-0 rounded-full" style:background={theme.gradient[1]}></span>
								<span class="truncate text-[11px] font-medium text-fg/85 sm:text-xs">{theme.name}</span>
							</div>
						</li>
					{/each}
				</ul>
			</article>

			{#each small as feature, i (feature.title)}
				<article
					use:reveal={(i % 3) * 80}
					use:spotlight
					data-reveal
					class="spotlight rounded-[var(--radius-lg)] border border-white/[0.07] bg-card p-6 transition-colors hover:border-white/[0.14] md:col-span-2"
				>
					<span class="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-primary">
						<Icon name={feature.icon} size={19} />
					</span>
					<h3 class="mt-4 text-lg font-semibold tracking-tight">{feature.title}</h3>
					<p class="mt-1.5 text-[15px] leading-relaxed text-pretty text-muted-fg">{feature.body}</p>
				</article>
			{/each}
		</div>
	</div>
</section>
