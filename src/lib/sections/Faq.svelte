<script lang="ts">
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '@ui-sdk/svelte/accordion';
	import Icon from '#lib/components/Icon.svelte';
	import { reveal } from '#lib/actions.ts';
	import { FAQ } from '#lib/site.ts';

</script>

<section id="faq" class="relative scroll-mt-24 py-28 sm:py-32" aria-labelledby="faq-title">
	<div class="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
		<div use:reveal data-reveal>
			<p class="text-brand text-sm font-semibold tracking-[0.2em] uppercase">Questions</p>
			<h2 id="faq-title" class="mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">
				Good to know.
			</h2>
		</div>

		<Accordion class="divide-y divide-white/[0.07] border-y border-white/[0.07]">
			{#each FAQ as item (item.id)}
				<AccordionItem value={item.id}>
					<AccordionHeader>
						<AccordionTrigger
							class="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold tracking-tight transition-colors hover:text-white"
						>
							{item.q}
							<span
								class="grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.06] transition-transform duration-500 ease-(--ease-out-expo) group-data-open:rotate-180"
							>
								<Icon name="chevron" size={16} />
							</span>
						</AccordionTrigger>
					</AccordionHeader>
					<AccordionPanel>
						<p class="max-w-2xl pb-6 text-[15px] leading-relaxed text-pretty text-muted-fg">{item.a}</p>
					</AccordionPanel>
				</AccordionItem>
			{/each}
		</Accordion>
	</div>
</section>
