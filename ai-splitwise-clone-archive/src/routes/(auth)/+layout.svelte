<script>
	let { children } = $props();
</script>

<div class="container mx-auto flex min-h-screen items-center justify-center px-4">
	{@render children?.()}
</div>
