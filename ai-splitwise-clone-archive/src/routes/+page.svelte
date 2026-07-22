<script>
	import Header from '@/components/header.svelte';
	import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
	import { Badge } from '@/components/ui/badge';
	import { Button } from '@/components/ui/button';
	import { Card, CardContent } from '@/components/ui/card';
	import { FEATURES, STEPS, TESTIMONIALS } from '@/landing';
	import { ArrowRight } from 'lucide-svelte';
	let { data } = $props();
</script>

<Header {data} />
<div class="flex flex-col pt-16">
	<section class="mt-20 space-y-10 px-5 pb-12 md:space-y-15">
		<div class="container mx-auto space-y-6 px-4 text-center md:px-6">
			<Badge variant="outline" class="bg-blue-100 text-blue-700">
				Split expenses. Simplify life.
			</Badge>

			<h1 class="mx-auto max-w-6xl gradient-title text-4xl font-bold md:text-8xl">
				The smartest way to split expenses with friends
			</h1>

			<p class="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed">
				Track shared expenses, split bills effortlessly, and settle up quickly. Never worry about
				who owes who again.
			</p>

			<div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
				<Button href="/dashboard" size="lg" class="bg-blue-600 hover:bg-blue-700">
					Get Started
					<ArrowRight class="ml-2 h-4 w-4" />
				</Button>
				<Button
					href="#how-it-works"
					variant="outline"
					size="lg"
					class="border-blue-600 text-blue-600 hover:bg-blue-50"
				>
					See How It Works
				</Button>
			</div>
		</div>

		<div class="container mx-auto max-w-5xl overflow-hidden rounded-xl shadow-xl">
			<div class="aspect-[16/9] gradient p-1">
				<img src="/hero.png" width={1280} height={720} alt="Banner" class="mx-auto rounded-lg" />
			</div>
		</div>
	</section>

	<section id="features" class="bg-gray-50 py-20">
		<div class="container mx-auto px-4 text-center md:px-6">
			<Badge variant="outline" class="bg-blue-100 text-blue-700">Features</Badge>
			<h2 class="mt-2 gradient-title text-3xl md:text-4xl">
				Everything you need to split expenses
			</h2>
			<p class="mx-auto mt-3 max-w-[700px] text-gray-500 md:text-xl/relaxed">
				Our platform provides all the tools you need to handle shared expenses with ease.
			</p>

			<div class="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each FEATURES as { title, Icon, bg, color, description } (title)}
					<Card class="flex flex-col items-center space-y-4 p-6 text-center">
						<div class={`rounded-full p-3 ${bg}`}>
							<!-- <Icon class={`h-6 w-6 ${color}`} /> -->
						</div>

						<h3 class="text-xl font-bold">{title}</h3>
						<p class="text-gray-500">{description}</p>
					</Card>
				{/each}
			</div>
		</div>
	</section>

	<section id="how-it-works" class="py-20">
		<div class="container mx-auto px-4 text-center md:px-6">
			<Badge variant="outline" class="bg-blue-100 text-blue-700">How It Works</Badge>
			<h2 class="mt-2 gradient-title text-3xl md:text-4xl">
				Splitting expenses has never been easier
			</h2>
			<p class="mx-auto mt-3 max-w-[700px] text-gray-500 md:text-xl/relaxed">
				Follow these simple steps to start tracking and splitting expenses with friends.
			</p>

			<div class="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
				{#each STEPS as { label, title, description } (label)}
					<div class="flex flex-col items-center space-y-4">
						<div
							class="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600"
						>
							{label}
						</div>
						<h3 class="text-xl font-bold">{title}</h3>
						<p class="text-center text-gray-500">{description}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="bg-gray-50 py-20">
		<div class="container mx-auto px-4 text-center md:px-6">
			<Badge variant="outline" class="bg-blue-100 text-blue-700">Testimonials</Badge>
			<h2 class="mt-2 gradient-title text-3xl md:text-4xl">What our users are saying</h2>

			<div class="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each TESTIMONIALS as { quote, name, role, image } (name)}
					<Card class="flex flex-col justify-between">
						<CardContent class="space-y-4 p-6">
							<p class="text-gray-500">{quote}</p>
							<div class="flex items-center space-x-3">
								<Avatar>
									<AvatarImage src={image} alt={name} />
									<AvatarFallback class="uppercase">
										{name.charAt(0)}
									</AvatarFallback>
								</Avatar>
								<div class="text-left">
									<p class="text-sm font-medium">{name}</p>
									<p class="text-sm text-muted-foreground">{role}</p>
								</div>
							</div>
						</CardContent>
					</Card>
				{/each}
			</div>
		</div>
	</section>

	<section class="gradient py-20">
		<div class="container mx-auto space-y-6 px-4 text-center md:px-6">
			<h2 class="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
				Ready to simplify expense sharing?
			</h2>
			<p class="mx-auto max-w-[600px] text-blue-100 md:text-xl/relaxed">
				Join thousands of users who have made splitting expenses stress‑free.
			</p>
			<Button href="/dashboard" size="lg" class="bg-blue-800 hover:opacity-90">
				Get Started
				<ArrowRight class="ml-2 h-4 w-4" />
			</Button>
		</div>
	</section>

	<footer class="border-t bg-gray-50 py-12 text-center text-sm text-muted-foreground">
		© {new Date().getFullYear()} Splitr. All rights reserved.
	</footer>
</div>
