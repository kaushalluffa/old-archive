<script>
	import { Button } from '@/components/ui/button';
	import * as Card from '@/components/ui/card';
	import { Input } from '@/components/ui/input';
	import { Label } from '@/components/ui/label';
</script>

<Card.Root class="w-md max-w-md animate-scale-in card-modern">
	<Card.Header class="gradient-title text-xl">
		<Card.Title>Create Account</Card.Title>
		<Card.Description>Create a new account by filling out the form below.</Card.Description>
	</Card.Header>

	<Card.Content>
		<form method="POST" action="?/signup" class="gap-6 flex flex-col" id="signup-form">
			<div class="grid gap-2">
				<Label for="name" class="text-sm font-medium">Name</Label>
				<Input name="name" id="name" type="text" class="input-modern" required />
			</div>

			<div class="grid gap-2">
				<Label for="email" class="text-sm font-medium">Email</Label>
				<Input name="email" id="email" type="email" class="input-modern" required />
			</div>
			<div class="grid gap-2">
				<Label for="password" class="text-sm font-medium">Password</Label>
				<Input name="password" id="password" type="password" class="input-modern" required />
			</div>
		</form>
	</Card.Content>
	<Card.Footer class="flex-col gap-2">
		<Button form="signup-form" type="submit" class="w-full">Sign Up</Button>
		<Button variant="outline" class="w-full" href="/sign-in">
			Already have an account? Sign in
		</Button>
	</Card.Footer>
</Card.Root>
