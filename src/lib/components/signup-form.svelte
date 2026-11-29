<script lang="ts">
	import * as Field from "#lib/components/ui/field/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import { Input } from "#lib/components/ui/input/index.js";
	import { cn } from "#lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let { class: className, onSignup, errorMsg = "", loading=false, ...restProps }: HTMLAttributes<HTMLFormElement> & {
		onSignup: (fullname: string, email: string, password: string) => void | Promise<void>;
		errorMsg?: string;
		loading?: boolean;
	} = $props();

	const id = $props.id();

	let fullname = $state("")
	let email = $state("")
	let password = $state("")
	let confirmPassword = $state("")
	let validationError = $state("")

	async function submitSignup(e:SubmitEvent) {
		e.preventDefault()
		if(loading) return;
		validationError = "";
		if(password != confirmPassword){
			validationError = "Passwords do not match.";
			return;
		}
		await onSignup(fullname, email, password)
	}

</script>

<form onsubmit={submitSignup}  class={cn("flex flex-col gap-6", className)} {...restProps}>
	<Field.Group>
		<div class="flex flex-col items-center gap-1 text-center">
			<h1 class="text-2xl font-bold">Create your account</h1>
			<p class="text-sm text-balance text-muted-foreground">
				Fill in the form below to create your account
			</p>
		</div>
		<Field.Field>
			<Field.Label for="name-{id}">Full Name</Field.Label>
			<Input bind:value={fullname} id="name-{id}" type="text" placeholder="John Doe" required />
		</Field.Field>
		<Field.Field>
			<Field.Label for="email-{id}">Email</Field.Label>
			<Input bind:value={email} id="email" type="email-{id}" placeholder="m@example.com" required />
		</Field.Field>
		<Field.Field>
			<Field.Label for="password-{id}">Password</Field.Label>
			<Input bind:value={password} id="password-{id}" type="password" minlength={8} required />
			<Field.Description>Must be at least 8 characters long.</Field.Description>
		</Field.Field>
		<Field.Field>
			<Field.Label for="confirm-password-{id}">Confirm Password</Field.Label>
			<Input bind:value={confirmPassword} id="confirm-password-{id}" type="password" minlength={8} required />
			<Field.Description class={validationError ? "text-destructive":""}>{validationError || "Please confirm your password."}</Field.Description>
		</Field.Field>
		<Field.Error errors={errorMsg ? [{ message: errorMsg }] : undefined} />
		<Field.Field>
			<Button type="submit" disabled={loading}>{ loading ? "Creating account.." : "Create Account"}</Button>
		</Field.Field>
		<Field.Separator>Or continue with</Field.Separator>
		<Field.Field>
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
				Sign up with Google
			</Button>
			<Field.Description class="px-6 text-center">
				Already have an account? <a href="/signin">Sign in</a>
			</Field.Description>
		</Field.Field>
	</Field.Group>
</form>
