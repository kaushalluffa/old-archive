<script>
	import { CreditCard, LayoutDashboard, LogIn, LogOut, User, UserPlus } from 'lucide-svelte';
	import { Button } from './ui/button';
	import { page } from '$app/state';

	let { data } = $props();
</script>

<header
	class="fixed top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60"
>
	<nav class="container mx-auto flex h-16 items-center justify-between px-4">
		<a href={data?.loggedInUser ? '/dashboard' : '/'} class="flex items-center gap-3">
			<img
				src={'/logo-large.svg'}
				alt="ExpenseFlow Logo"
				width={200}
				height={60}
				class="h-12 w-auto object-contain"
			/>
		</a>

		{#if page.url.pathname === '/'}
			<div class="hidden items-center gap-6 md:flex">
				<a
					href="#features"
					class="text-sm font-medium transition-colors duration-300 hover:text-blue-600"
				>
					Features
				</a>
				<a
					href="#how-it-works"
					class="text-sm font-medium transition-colors duration-300 hover:text-blue-600"
				>
					How It Works
				</a>
			</div>
		{/if}

		<div class="flex items-center gap-4">
			{#if data?.loggedInUser}
				<div class="hidden items-center gap-2 md:flex">
					<Button
						href="/dashboard"
						variant="outline"
						class="inline-flex items-center gap-2 rounded-xl transition-all duration-300 hover:border-blue-600 hover:text-blue-600"
					>
						<LayoutDashboard class="h-4 w-4" />
						Dashboard
					</Button>

					<Button
						href="/expenses"
						variant="outline"
						class="inline-flex items-center gap-2 rounded-xl transition-all duration-300 hover:border-blue-600 hover:text-blue-600"
					>
						<CreditCard class="h-4 w-4" />
						All Expenses
					</Button>
				</div>
				<div class="flex items-center gap-2 md:hidden">
					<Button
						href="/dashboard"
						variant="ghost"
						class="h-10 w-10 rounded-xl p-0"
						aria-label="Dashboard"
					>
						<LayoutDashboard class="h-4 w-4" />
					</Button>

					<Button
						href="/expenses"
						variant="ghost"
						class="h-10 w-10 rounded-xl p-0"
						aria-label="All Expenses"
					>
						<CreditCard class="h-4 w-4" />
					</Button>
				</div>

				<div class="flex items-center gap-2">
					<div class="flex items-center gap-2 text-sm">
						<User class="h-4 w-4" />
						<span class="hidden md:inline">{data?.loggedInUser?.name}</span>
					</div>
					<form method="POST" action="?/logout">
						<Button
							type="submit"
							variant="ghost"
							size="sm"
							class="rounded-xl text-red-600 transition-all duration-300 hover:bg-red-50 hover:text-red-700"
							aria-label="Log Out"
						>
							<LogOut class="h-4 w-4" />
						</Button>
					</form>
				</div>
			{:else}
				<Button variant="ghost" href="/sign-in" class="rounded-xl transition-all duration-300">
					<LogIn class="mr-2 h-4 w-4" />
					Sign In
				</Button>

				<Button variant="default" href="/sign-up">
					<UserPlus class="mr-2 h-4 w-4" />
					Get Started
				</Button>
			{/if}
		</div>
	</nav>
</header>
