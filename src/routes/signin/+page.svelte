<script lang="ts">
    import { authClient } from "#lib/auth-client.ts";
	import LoginForm from "#lib/components/login-form.svelte";
    import { goto } from "$app/navigation";

    let errorMsg = $state("");
    // let loading = $state(false);

    async function handleSignin(email: string, password: string) {
        
        errorMsg = "";
        // loading = true;

        const { error } = await authClient.signIn.email(
            { email, password },
            {
            onSuccess: () => {
                goto("/todos");
            },
            onError: (ctx) => {
                errorMsg = ctx.error.message;
            },
            }
        );

        if (error) {
            errorMsg = error.message ?? "Sign in failed.";
        }
        // loading = false;
    }
</script>

<div class="grid min-h-svh lg:grid-cols-1">
    <div class="flex flex-col gap-4 p-6 md:p-10">
        <div class="flex flex-1 items-center justify-center">
            <div class="w-full max-w-xs">
                <LoginForm onSignin={handleSignin} errorMsg={errorMsg} />
            </div>
        </div>
    </div>

</div>

