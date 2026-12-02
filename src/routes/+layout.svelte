<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<a
	href="#main"
	class="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg focus:translate-y-0"
	>Skip to content</a
>
<div class="grain pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-overlay" aria-hidden="true"></div>
{@render children()}
