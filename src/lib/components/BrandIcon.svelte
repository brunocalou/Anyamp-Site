<script lang="ts">
	import { siApple, siGithub, siLinux, siStripe, siWinamp } from 'simple-icons';

	const brands = {
		apple: siApple.path,
		linux: siLinux.path,
		github: siGithub.path,
		stripe: siStripe.path,
		winamp: siWinamp.path,
		windows: 'M1 3.5 10 2.2v8.6H1V3.5Zm10-1.4L23 .5v10.3H11V2.1ZM1 12.2h9v8.6L1 19.5v-7.3Zm10 0h12v10.3l-12-1.6v-8.7Z'
	} as const;

	interface Props {
		name: keyof typeof brands;
		size?: number;
		class?: string;
	}

	let { name, size = 20, class: className = '' }: Props = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class={className}>
	<path d={brands[name]} />
</svg>
