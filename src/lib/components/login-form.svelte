<script lang="ts">
	import { Button } from "#lib/components/ui/button/index.js";
	import {
		FieldGroup,
		Field,
		FieldLabel,
		FieldDescription,
		FieldSeparator,
	} from "#lib/components/ui/field/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
	import { cn, type WithElementRef } from "#lib/utils.js";
	import type { HTMLFormAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		onSignin,
		errorMsg,
		...restProps
	}: WithElementRef<HTMLFormAttributes> & {
		onSignin: (email: string, password: string) => void | Promise<void>;
		errorMsg: string;
	} = $props();

	const id = $props.id();

	let email = $state("")
	let password = $state("")

	async function submitLogin(e:SubmitEvent) {
		e.preventDefault()
		await onSignin(email, password)
	}


</script>

<form onsubmit={submitLogin} class={cn("flex flex-col gap-6", className)} bind:this={ref} {...restProps}>
	<FieldGroup>
		<div class="flex flex-col items-center gap-1 text-center">
			<h1 class="text-2xl font-bold">Login to your account</h1>
			<p class="text-sm text-balance text-muted-foreground">
				Enter your email below to login to your account
			</p>
		</div>
		<Field>
			<FieldLabel for="email-{id}">Email</FieldLabel>
			<Input bind:value={email} id="email-{id}" type="email" placeholder="my@example.com" required />
		</Field>
		<Field>
			<div class="flex items-center">
				<FieldLabel for="password-{id}">Password</FieldLabel>
				<!-- <a href="##" class="ms-auto text-sm underline-offset-4 hover:underline">
					Forgot your password?
				</a> -->
			</div>
			<Input bind:value={password} id="password-{id}" type="password" required />
		</Field>
		{#if errorMsg}
			<p role="alert" class="text-sm text-destructive">{errorMsg}</p>
		{/if}
		<Field>
			<Button type="submit">Login</Button>
		</Field>
		<FieldSeparator>Or continue with</FieldSeparator>
		<Field>
			<Button variant="outline" type="button">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					class="size-4"
					aria-hidden="true"
				>
					<path fill="#4285F4" d="M21.35 12.23c0-.71-.06-1.42-.18-2.1H12v3.98h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.7 2.91-4.2 2.91-7.27Z" />
					<path fill="#34A853" d="M12 21.5c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.93-3.31.93-2.54 0-4.69-1.72-5.46-4.02H3.3v2.52A9.75 9.75 0 0 0 12 21.5Z" />
					<path fill="#FBBC05" d="M6.54 13.6a5.85 5.85 0 0 1 0-3.2V7.88H3.3a9.75 9.75 0 0 0 0 8.24l3.24-2.52Z" />
					<path fill="#EA4335" d="M12 6.38c1.39 0 2.64.48 3.62 1.43l2.71-2.71A9.19 9.19 0 0 0 12 2.5a9.75 9.75 0 0 0-8.7 5.38l3.24 2.52c.77-2.3 2.92-4.02 5.46-4.02Z" />
				</svg>
				Login with Google
			</Button>

			<FieldDescription class="text-center">
				Don't have an account?
				<a href="/signup" class="underline underline-offset-4">
					Sign up
				</a>
			</FieldDescription>
		</Field>
	</FieldGroup>
</form>
