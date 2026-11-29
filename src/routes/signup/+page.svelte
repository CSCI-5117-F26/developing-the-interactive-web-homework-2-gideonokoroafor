<script lang="ts">
    import { authClient } from "#lib/auth-client.ts";
	import SignupForm from "#lib/components/signup-form.svelte";
    import { goto } from "$app/navigation";

    let errorMsg = $state("");
    let loading = $state(false);

    async function handleSignup(name: string, email: string, password: string) {

        errorMsg = "";
        loading = true;

        try {
            const {error} = await authClient.signUp.email({ name, email, password });
            if(error){
                errorMsg = error.message ?? "Signup failed.";
                return;
            }
            goto("/todos");
        } finally {
            loading = false;
        }

    }
</script>

<div class="grid min-h-svh lg:grid-cols-1">
	<div class="flex flex-col gap-4 p-6 md:p-10">
		<div class="flex flex-1 items-center justify-center">
			<div class="w-full max-w-xs">
				<SignupForm onSignup={handleSignup} {errorMsg} {loading} />
			</div>
		</div>
	</div>
</div>