<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-overlay" aria-hidden="true"></div>
{@render children()}
