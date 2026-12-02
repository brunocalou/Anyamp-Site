import type { Action } from 'svelte/action';

/** Shows the element once it scrolls into view (see [data-reveal] in the layout). */
export const reveal: Action<HTMLElement, number | undefined> = (node, delay = 0) => {
	node.style.setProperty('--reveal-delay', `${delay}ms`);
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.dataset.visible = '';
					observer.disconnect();
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	observer.observe(node);
	return { destroy: () => observer.disconnect() };
};

/** Follows the pointer with --x and --y, for the spotlight utility. */
export const spotlight: Action<HTMLElement> = (node) => {
	const move = (event: PointerEvent) => {
		const box = node.getBoundingClientRect();
		node.style.setProperty('--x', `${event.clientX - box.left}px`);
		node.style.setProperty('--y', `${event.clientY - box.top}px`);
	};
	node.addEventListener('pointermove', move);
	return { destroy: () => node.removeEventListener('pointermove', move) };
};

/** Plays a muted video while it is on screen, unless the visitor asks for less motion. */
export const playInView: Action<HTMLVideoElement> = (video) => {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	const observer = new IntersectionObserver(([entry]) => {
		if (entry.isIntersecting) {
			if (video.preload === 'none') video.preload = 'auto';
			video.play().catch(() => {});
		} else {
			video.pause();
		}
	});
	observer.observe(video);
	return { destroy: () => observer.disconnect() };
};
