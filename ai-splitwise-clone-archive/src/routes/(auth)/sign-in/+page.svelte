<script>
	import { Button } from '@/components/ui/button';
	import * as Card from '@/components/ui/card';
	import { Input } from '@/components/ui/input';
	import { Label } from '@/components/ui/label';
</script>

<Card.Root class="w-md max-w-md animate-scale-in card-modern">
	<Card.Header class="gradient-title text-xl">
		<Card.Title>Log In</Card.Title>
		<Card.Description>Log in to your account by filling out the form below.</Card.Description>
	</Card.Header>

	<Card.Content>
		<form method="POST" action="?/signin" class="flex flex-col gap-6" id="signin-form">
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
		<Button form="signin-form" type="submit" class="w-full">Log In</Button>
		<Button variant="outline" class="w-full" href="/sign-up">
			Don't have an account? Sign Up
		</Button>
	</Card.Footer>
</Card.Root>
